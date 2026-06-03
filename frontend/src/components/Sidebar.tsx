import React, { useState } from 'react';

interface Cliente {
  id: number;
  nombre: string;
  imagen_url: string;
  presupuesto_mensual: number;
}

interface SidebarProps {
  clientes: Cliente[];
  selectedCliente: Cliente | null;
  onSelect: (cliente: Cliente) => void;
  onAdd: (nombre: string, presupuesto: number) => void;
  onDelete: (id: number) => void;
}

export default function Sidebar({ clientes, selectedCliente, onSelect, onAdd, onDelete }: SidebarProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newNombre, setNewNombre] = useState('');
  const [newPresupuesto, setNewPresupuesto] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNombre || !newPresupuesto) return;
    onAdd(newNombre, parseFloat(newPresupuesto));
    setNewNombre('');
    setNewPresupuesto('');
    setShowAddForm(false);
  };

  return (
    <aside className="glass-panel" style={{ width: '320px', height: 'calc(100vh - 40px)', margin: '20px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ marginBottom: '24px', color: 'var(--accent-hover)', letterSpacing: '-0.5px' }}>MetaAds <span style={{color:'white'}}>Dash</span></h2>
      
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
        <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '12px' }}>Tus Clientes</h3>
        
        {clientes.map(c => (
          <div 
            key={c.id} 
            onClick={() => onSelect(c)}
            className="animate-fade-in"
            style={{ 
              padding: '14px', 
              marginBottom: '10px', 
              borderRadius: '12px',
              cursor: 'pointer',
              background: selectedCliente?.id === c.id ? 'var(--accent-color)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${selectedCliente?.id === c.id ? 'transparent' : 'rgba(255,255,255,0.05)'}`,
              transition: 'all 0.2s',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: selectedCliente?.id === c.id ? '0 4px 12px rgba(59, 130, 246, 0.3)' : 'none'
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{c.nombre}</div>
              <div style={{ fontSize: '0.8rem', opacity: selectedCliente?.id === c.id ? 0.9 : 0.6, marginTop: '2px' }}>
                ${Number(c.presupuesto_mensual).toLocaleString('es-MX')} / mes
              </div>
            </div>
            <button 
              className="btn-danger" 
              onClick={(e) => { e.stopPropagation(); onDelete(c.id); }}
              title="Eliminar cliente"
            >
              ×
            </button>
          </div>
        ))}
        {clientes.length === 0 && <p style={{ opacity: 0.5, fontSize: '0.9rem', textAlign: 'center', marginTop: '20px' }}>No hay clientes aún.</p>}
      </div>

      <div style={{ marginTop: '24px' }}>
        {showAddForm ? (
          <form onSubmit={handleAdd} className="glass-panel animate-fade-in" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(0,0,0,0.2)' }}>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Nuevo Cliente</h4>
            <input 
              placeholder="Nombre del cliente" 
              value={newNombre} 
              onChange={e => setNewNombre(e.target.value)} 
              autoFocus
            />
            <input 
              type="number" 
              placeholder="Presupuesto (MXN)" 
              value={newPresupuesto} 
              onChange={e => setNewPresupuesto(e.target.value)} 
            />
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <button type="submit" className="btn-primary" style={{ flex: 1, padding: '8px' }}>Guardar</button>
              <button type="button" onClick={() => setShowAddForm(false)} style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 12px' }}>Cancelar</button>
            </div>
          </form>
        ) : (
          <button className="btn-primary" style={{ width: '100%', padding: '12px' }} onClick={() => setShowAddForm(true)}>
            + Agregar Cliente
          </button>
        )}
      </div>
    </aside>
  );
}
