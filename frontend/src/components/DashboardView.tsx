import React, { useState } from 'react';
import DragDropUpload from './DragDropUpload';

interface Cliente {
  id: number;
  nombre: string;
  presupuesto_mensual: number;
}

interface DashboardViewProps {
  cliente: Cliente | null;
}

export default function DashboardView({ cliente }: DashboardViewProps) {
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    if (!cliente) return;
    setUploadStatus('Subiendo archivo y procesando...');
    
    // Simulación de carga (en Fase 4 se conectará con fechas reales)
    setTimeout(() => {
      setUploadStatus('¡Archivo procesado exitosamente! Los datos están listos para análisis.');
      setTimeout(() => setUploadStatus(null), 4000);
    }, 1500);
  };

  if (!cliente) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <div className="glass-panel animate-fade-in" style={{ padding: '48px', textAlign: 'center', maxWidth: '440px', background: 'rgba(25, 28, 36, 0.4)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📊</div>
          <h2 style={{ marginBottom: '16px', fontSize: '1.5rem', fontWeight: 600 }}>Bienvenido al Gestor MetaAds</h2>
          <p style={{ opacity: 0.7, lineHeight: 1.6 }}>Selecciona un cliente del menú lateral izquierdo o agrega uno nuevo para comenzar a administrar su presupuesto y métricas.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: '28px', height: '100vh', overflowY: 'auto' }}>
      
      <header className="glass-panel animate-fade-in" style={{ padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 700, letterSpacing: '-0.5px' }}>{cliente.nombre}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success-color)' }}></span>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Presupuesto Mensual: <span style={{ color: 'white', fontWeight: 600 }}>${Number(cliente.presupuesto_mensual).toLocaleString('es-MX')} MXN</span>
            </p>
          </div>
        </div>
        <div style={{ 
          width: '56px', height: '56px', borderRadius: '50%', 
          background: 'linear-gradient(135deg, var(--accent-color), #8b5cf6)', 
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          fontSize: '1.5rem', fontWeight: 'bold', boxShadow: '0 8px 16px rgba(59, 130, 246, 0.3)'
        }}>
          {cliente.nombre.charAt(0).toUpperCase()}
        </div>
      </header>

      <section className="glass-panel animate-fade-in" style={{ padding: '32px', animationDelay: '0.1s' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Importar Nuevos Datos</h2>
        </div>
        <DragDropUpload onUpload={handleUpload} />
        {uploadStatus && (
          <div className="animate-fade-in" style={{ marginTop: '20px', padding: '14px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)', border: '1px solid rgba(16, 185, 129, 0.2)', textAlign: 'center', fontWeight: 500 }}>
            {uploadStatus}
          </div>
        )}
      </section>

      {/* Áreas difuminadas preparadas para la Fase 4 */}
      <section className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', opacity: 0.4, animationDelay: '0.2s' }}>
        <div className="glass-panel" style={{ padding: '24px', height: '140px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ width: '40%', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', marginBottom: '16px' }}></div>
          <div style={{ width: '70%', height: '24px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}></div>
        </div>
        <div className="glass-panel" style={{ padding: '24px', height: '140px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ width: '40%', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', marginBottom: '16px' }}></div>
          <div style={{ width: '70%', height: '24px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}></div>
        </div>
        <div className="glass-panel" style={{ padding: '24px', height: '140px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ width: '40%', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', marginBottom: '16px' }}></div>
          <div style={{ width: '70%', height: '24px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}></div>
        </div>
      </section>
      
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', opacity: 0.5 }}>
        Dashboard de Métricas (Próximamente en Fase 4)
      </p>

    </div>
  );
}
