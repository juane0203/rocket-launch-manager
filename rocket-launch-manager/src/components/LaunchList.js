export function LaunchList(launches) {
  if (!launches || launches.length === 0) {
    return '<div class="text-dim">NO SE DETECTAN MISIONES ACTIVAS.</div>';
  }

  const rows = launches.map(launch => {
    let statusColorClass = 'text-dim';
    if (launch.status === 'GO') statusColorClass = 'text-accent';
    if (launch.status === 'HOLD' || launch.status === 'NO-GO') statusColorClass = 'text-alert';
    if (launch.status === 'POR DETERM.') statusColorClass = 'text-warning'; // We might need to define warning color if not present

    return `
      <div class="launch-row">
        <div class="launch-id text-dim">${launch.id}</div>
        <div class="launch-mission"><strong>${launch.mission}</strong></div>
        <div class="launch-vehicle">${launch.vehicle}</div>
        <div class="launch-site text-dim">${launch.site}</div>
        <div class="launch-window">${new Date(launch.window).toISOString().split('T')[0]}</div>
        <div class="launch-status ${statusColorClass}">[${launch.status}]</div>
        <div class="launch-actions">
           <button class="btn btn-sm" data-id="${launch.id}">DETALLES</button>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="launch-table">
      <div class="launch-row header-row text-dim">
        <div>ID</div>
        <div>MISIÓN</div>
        <div>VEHÍCULO</div>
        <div>SITIO</div>
        <div>VENTANA</div>
        <div>ESTADO</div>
        <div>CMD</div>
      </div>
      ${rows}
    </div>
  `;
}
