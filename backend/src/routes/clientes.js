const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los clientes
router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM Clientes ORDER BY fecha_creacion DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener clientes:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Agregar un nuevo cliente
router.post('/', async (req, res) => {
  const { nombre, imagen_url, presupuesto_mensual } = req.body;
  
  if (!nombre || presupuesto_mensual === undefined) {
    return res.status(400).json({ error: 'Faltan campos obligatorios: nombre o presupuesto_mensual' });
  }

  try {
    const query = `
      INSERT INTO Clientes (nombre, imagen_url, presupuesto_mensual)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [nombre, imagen_url || null, presupuesto_mensual];
    const { rows } = await db.query(query, values);
    
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Error al crear cliente:', error);
    res.status(500).json({ error: 'Error al crear el cliente' });
  }
});

// Eliminar un cliente por ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await db.query('DELETE FROM Clientes WHERE id = $1', [id]);
    
    if (rowCount === 0) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    
    res.json({ mensaje: 'Cliente eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    res.status(500).json({ error: 'Error al eliminar el cliente' });
  }
});

module.exports = router;
