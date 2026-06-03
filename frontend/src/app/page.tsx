"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import DashboardView from '@/components/DashboardView';

interface Cliente {
  id: number;
  nombre: string;
  imagen_url: string;
  presupuesto_mensual: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export default function Home() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      const res = await fetch(`${API_URL}/clientes`);
      if (res.ok) {
        const data = await res.json();
        setClientes(data);
      }
    } catch (error) {
      console.error("Error al obtener clientes:", error);
    }
  };

  const handleAddCliente = async (nombre: string, presupuesto: number) => {
    try {
      const res = await fetch(`${API_URL}/clientes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, presupuesto_mensual: presupuesto })
      });
      if (res.ok) {
        const newCliente = await res.json();
        setClientes([newCliente, ...clientes]);
        setSelectedCliente(newCliente);
      }
    } catch (error) {
      console.error("Error al crear cliente:", error);
    }
  };

  const handleDeleteCliente = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este cliente? Se borrarán todos sus reportes.")) return;
    
    try {
      const res = await fetch(`${API_URL}/clientes/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setClientes(clientes.filter(c => c.id !== id));
        if (selectedCliente?.id === id) {
          setSelectedCliente(null);
        }
      }
    } catch (error) {
      console.error("Error al eliminar cliente:", error);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar 
        clientes={clientes} 
        selectedCliente={selectedCliente} 
        onSelect={setSelectedCliente} 
        onAdd={handleAddCliente}
        onDelete={handleDeleteCliente}
      />
      <DashboardView cliente={selectedCliente} />
    </div>
  );
}
