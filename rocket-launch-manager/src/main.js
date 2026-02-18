import './style.css'
import { launches } from './data.js'
import { LaunchList } from './components/LaunchList.js'
import { LaunchDetails } from './components/LaunchDetails.js'
import { LaunchForm } from './components/LaunchForm.js'

let appState = {
  view: 'dashboard', // dashboard, details, add
  selectedLaunchId: null,
  launches: [...launches] // Clone default data
};

function render() {
  const app = document.querySelector('#main-content');

  if (appState.view === 'dashboard') {
    app.innerHTML = `
      <div class="panel">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2>Lanzamientos Activos // MONITOREO</h2>
            <div style="display: flex; gap: 16px;">
                <button class="btn btn-sm" id="refresh-btn">ACTUALIZAR</button>
                <button class="btn btn-sm" id="add-btn">+ NUEVA MISIÓN</button>
            </div>
        </div>
        ${LaunchList(appState.launches)}
      </div>
    `;

    // Attach Event Listeners for Dashboard
    document.querySelectorAll('.btn[data-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        appState.selectedLaunchId = id;
        appState.view = 'details';
        render();
      });
    });

    document.getElementById('add-btn').addEventListener('click', () => {
      appState.view = 'add';
      render();
    });

  } else if (appState.view === 'details') {
    const launch = appState.launches.find(l => l.id === appState.selectedLaunchId);
    app.innerHTML = LaunchDetails(launch, () => {
      appState.view = 'dashboard';
      appState.selectedLaunchId = null;
      render();
    });

  } else if (appState.view === 'add') {
    app.innerHTML = LaunchForm((data) => {
      // Add new launch
      const newId = `L-${new Date().getFullYear()}-${String(appState.launches.length + 1).padStart(3, '0')}`;
      const newLaunch = {
        id: newId,
        mission: data.mission.toUpperCase(),
        vehicle: data.vehicle,
        site: data.site.toUpperCase(),
        window: data.window, // Keep original format for now
        status: 'POR DETERM.',
        payload: data.payload.toUpperCase() || 'CLASIFICADO',
        orbit: 'LEO' // Default
      };
      appState.launches.push(newLaunch);
      appState.view = 'dashboard';
      render();
    }, () => {
      // Cancel
      appState.view = 'dashboard';
      render();
    });
  }
}

// Initial Render
render();
