-- Creación de la tabla Clientes
CREATE TABLE IF NOT EXISTS Clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    imagen_url TEXT,
    presupuesto_mensual DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Creación de la tabla Reportes_Semanales
CREATE TABLE IF NOT EXISTS Reportes_Semanales (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER NOT NULL REFERENCES Clientes(id) ON DELETE CASCADE,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    importe_gastado DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    reacciones INTEGER NOT NULL DEFAULT 0,
    mensajes INTEGER NOT NULL DEFAULT 0,
    visualizaciones INTEGER NOT NULL DEFAULT 0,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices recomendados para optimizar consultas de filtrado por fechas
CREATE INDEX IF NOT EXISTS idx_reportes_cliente_id ON Reportes_Semanales(cliente_id);
CREATE INDEX IF NOT EXISTS idx_reportes_fechas ON Reportes_Semanales(fecha_inicio, fecha_fin);
