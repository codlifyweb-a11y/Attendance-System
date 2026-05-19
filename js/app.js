import store from './store.js';

// Views
const views = {
    '#login': () => import('./views/LoginView.js'),
    '#dashboard': () => import('./views/DashboardView.js'),
    '#attendance': () => import('./views/AttendanceView.js'),
    '#employees': () => import('./views/EmployeesView.js'),
    '#reports': () => import('./views/ReportsView.js'),
};

// Components
import Sidebar from './components/Sidebar.js';
import Header from './components/Header.js';

async function router() {
    const root = document.getElementById('app');
    const hash = window.location.hash || '#dashboard';

    // Auth Guard
    if (!store.state.user && hash !== '#login') {
        window.location.hash = '#login';
        return;
    }

    if (store.state.user && hash === '#login') {
        window.location.hash = '#dashboard';
        return;
    }

    const viewLoader = views[hash] || views['#dashboard'];
    
    try {
        const { default: View } = await viewLoader();
        
        if (hash === '#login') {
            root.innerHTML = View.render();
            View.init();
        } else {
            root.innerHTML = `
                <div class="layout">
                    ${Sidebar.render()}
                    ${Header.render()}
                    <main id="main-content">
                        ${View.render()}
                    </main>
                </div>
            `;
            Sidebar.init();
            Header.init();
            View.init();
        }
    } catch (error) {
        console.error('Routing error:', error);
        root.innerHTML = `<div class="p-4">Error loading view: ${error.message}</div>`;
    }
}

// Listen for changes
window.addEventListener('hashchange', router);
window.addEventListener('load', router);

// Global event delegation for navigation
document.addEventListener('click', (e) => {
    if (e.target.matches('[data-link]')) {
        e.preventDefault();
        window.location.hash = e.target.getAttribute('href');
    }
});
