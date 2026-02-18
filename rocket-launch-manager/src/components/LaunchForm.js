export function LaunchForm(onSubmit, onCancel) {
   setTimeout(() => {
      document.getElementById('launch-form').addEventListener('submit', (e) => {
         e.preventDefault();
         const formData = new FormData(e.target);
         const data = Object.fromEntries(formData.entries());
         onSubmit(data);
      });
      document.getElementById('cancel-btn').addEventListener('click', onCancel);
   }, 0);

   return `
    <div class="panel">
      <h2>INICIAR NUEVA MISIÓN // CLASIFICADO</h2>
      <form id="launch-form" style="display: flex; flex-direction: column; gap: 16px; max-width: 500px;">
        
        <div style="display: flex; flex-direction: column; gap: 4px;">
           <label for="mission" class="text-dim" style="font-size: 0.8rem;">NOMBRE EN CLAVE DE LA MISIÓN</label>
           <input type="text" name="mission" required style="background: var(--color-surface); border: 1px solid var(--border-color); color: var(--color-text); padding: 8px; font-family: var(--font-mono);">
        </div>

        <div style="display: flex; flex-direction: column; gap: 4px;">
           <label for="vehicle" class="text-dim" style="font-size: 0.8rem;">TIPO DE VEHÍCULO</label>
           <select name="vehicle" style="background: var(--color-surface); border: 1px solid var(--border-color); color: var(--color-text); padding: 8px; font-family: var(--font-mono);">
              <option value="FALCON-9">FALCON-9</option>
              <option value="STARSHIP">STARSHIP</option>
              <option value="ATLAS-V">ATLAS-V</option>
              <option value="ELECTRON">ELECTRON</option>
              <option value="VULCAN">VULCAN</option>
           </select>
        </div>

        <div style="display: flex; flex-direction: column; gap: 4px;">
           <label for="site" class="text-dim" style="font-size: 0.8rem;">SITIO DE LANZAMIENTO</label>
           <input type="text" name="site" value="KSC LC-39A" style="background: var(--color-surface); border: 1px solid var(--border-color); color: var(--color-text); padding: 8px; font-family: var(--font-mono);">
        </div>

        <div style="display: flex; flex-direction: column; gap: 4px;">
           <label for="window" class="text-dim" style="font-size: 0.8rem;">VENTANA DE LANZAMIENTO</label>
           <input type="datetime-local" name="window" required style="background: var(--color-surface); border: 1px solid var(--border-color); color: var(--color-text); padding: 8px; font-family: var(--font-mono);">
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 4px;">
           <label for="payload" class="text-dim" style="font-size: 0.8rem;">CARGA ÚTIL</label>
           <input type="text" name="payload" placeholder="CLASIFICADO" style="background: var(--color-surface); border: 1px solid var(--border-color); color: var(--color-text); padding: 8px; font-family: var(--font-mono);">
        </div>

         <div style="display: flex; gap: 16px; margin-top: 16px;">
            <button type="submit" class="btn">INICIAR</button>
            <button type="button" id="cancel-btn" class="btn btn-alert">ABORTAR</button>
         </div>
      </form>
    </div>
  `;
}
