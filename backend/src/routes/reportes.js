const express = require('express');
const router = express.Router();
const multer = require('multer');
const xlsx = require('xlsx');
const db = require('../db');

// Configuración de Multer para almacenar el archivo en memoria
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Obtener métricas por cliente y rango de fechas
router.get('/', async (req, res) => {
  const { cliente_id, fecha_inicio, fecha_fin } = req.query;

  if (!cliente_id) {
    return res.status(400).json({ error: 'El parámetro cliente_id es obligatorio' });
  }

  try {
    let query = 'SELECT * FROM Reportes_Semanales WHERE cliente_id = $1';
    const params = [cliente_id];

    if (fecha_inicio && fecha_fin) {
      query += ' AND fecha_inicio >= $2 AND fecha_fin <= $3';
      params.push(fecha_inicio, fecha_fin);
    }
    
    query += ' ORDER BY fecha_inicio ASC';

    const { rows } = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener reportes:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Procesar archivo Excel/CSV y guardar métricas
router.post('/upload', upload.single('archivo'), async (req, res) => {
  const { cliente_id, fecha_inicio, fecha_fin } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: 'No se ha proporcionado ningún archivo' });
  }

  if (!cliente_id || !fecha_inicio || !fecha_fin) {
    return res.status(400).json({ error: 'Faltan datos obligatorios: cliente_id, fecha_inicio o fecha_fin' });
  }

  try {
    // Leer el archivo desde el buffer de memoria
    const workbook = xlsx.read(file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    
    // Convertir la hoja a JSON
    const data = xlsx.utils.sheet_to_json(sheet);

    // Variables para acumular las métricas
    let totalGastado = 0;
    let totalReacciones = 0;
    let totalMensajes = 0;
    let totalVisualizaciones = 0;

    // Procesar cada fila. Ajusta los nombres de las columnas según el formato real de Meta Ads
    data.forEach((row) => {
      // Buscar columnas clave ignorando mayúsculas o espacios extra
      const getVal = (keywords) => {
        const key = Object.keys(row).find(k => keywords.some(kw => k.toLowerCase().includes(kw)));
        return key ? (parseFloat(row[key]) || 0) : 0;
      };

      totalGastado += getVal(['importe gastado', 'amount spent', 'gasto']);
      totalReacciones += getVal(['reacciones', 'reactions', 'post_reaction']);
      totalMensajes += getVal(['mensajes', 'messages', 'messaging_conversation']);
      totalVisualizaciones += getVal(['impresiones', 'impressions', 'visualizaciones']);
    });

    // Guardar en la base de datos
    const query = `
      INSERT INTO Reportes_Semanales 
        (cliente_id, fecha_inicio, fecha_fin, importe_gastado, reacciones, mensajes, visualizaciones)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    const values = [
      cliente_id, 
      fecha_inicio, 
      fecha_fin, 
      totalGastado, 
      totalReacciones, 
      totalMensajes, 
      totalVisualizaciones
    ];

    const { rows } = await db.query(query, values);

    res.status(201).json({
      mensaje: 'Archivo procesado y guardado correctamente',
      reporte: rows[0]
    });
  } catch (error) {
    console.error('Error al procesar archivo:', error);
    res.status(500).json({ error: 'Error al procesar el archivo Excel/CSV' });
  }
});

module.exports = router;
