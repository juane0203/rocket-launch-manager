export function LaunchDetails(launch, onBack) {
  if (!launch) return '<div class="text-alert">ERROR: DATOS DE LANZAMIENTO CORRUPTOS</div>';

  setTimeout(() => {
    const backBtn = document.getElementById('back-btn');
    if (backBtn) backBtn.addEventListener('click', onBack);
  }, 0);

  let statusColorClass = 'text-dim';
  if (launch.status === 'GO') statusColorClass = 'text-accent';
  if (launch.status === 'HOLD' || launch.status === 'NO-GO') statusColorClass = 'text-alert';

  return `
    <div class="panel">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2>CONTROL DE MISIÓN // ${launch.mission}</h2>
        <button id="back-btn" class="btn">< VOLVER AL PANEL</button>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div>
           <div class="text-dim" style="font-size: 0.8rem; margin-bottom: 4px;">CONFIGURACIÓN DEL VEHÍCULO</div>
           <div style="font-size: 1.2rem; margin-bottom: 16px;">${launch.vehicle}</div>

           <div class="text-dim" style="font-size: 0.8rem; margin-bottom: 4px;">SITIO DE LANZAMIENTO</div>
           <div style="font-size: 1.2rem; margin-bottom: 16px;">${launch.site}</div>

           <div class="text-dim" style="font-size: 0.8rem; margin-bottom: 4px;">INSERCIÓN ORBITAL</div>
           <div style="font-size: 1.2rem; margin-bottom: 16px;">${launch.orbit}</div>
        </div>
        
        <div>
           <div class="text-dim" style="font-size: 0.8rem; margin-bottom: 4px;">T-MINUS / VENTANA</div>
           <div style="font-size: 1.2rem; margin-bottom: 16px;">${new Date(launch.window).toISOString()}</div>

           <div class="text-dim" style="font-size: 0.8rem; margin-bottom: 4px;">ESTADO DE LA MISIÓN</div>
           <div style="font-size: 1.2rem; margin-bottom: 16px; font-weight: bold;" class="${statusColorClass}">
             ${launch.status}
           </div>

           <div class="text-dim" style="font-size: 0.8rem; margin-bottom: 4px;">MANIFIESTO DE CARGA</div>
           <div style="font-size: 1.2rem; margin-bottom: 16px;">${launch.payload}</div>
        </div>
      </div>

      <div style="margin-top: 32px; border-top: 1px solid var(--border-color); padding-top: 20px;">
        <h3 style="font-size: 0.9rem; color: var(--color-text-dim); margin-bottom: 12px;">TELEMETRÍA DE VUELO (SIMULADA)</h3>
        <div style="font-family: monospace; color: var(--color-accent); font-size: 0.8rem;">
          ALT: 0.00 km | VEL: 0.0 m/s | PITCH: 0.0° | YAW: 0.0°
        </div>
        <div style="margin-top: 8px; height: 100px; background: rgba(0,255,204,0.05); border: 1px solid var(--color-accent-dim); display: flex; align-items: center; justify-content: center;">
            [SIN SEÑAL]
        </div>
      </div>
    </div>
  `;
}
