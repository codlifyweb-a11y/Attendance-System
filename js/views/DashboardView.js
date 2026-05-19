import { mockStats, mockAttendance } from '../data/mocks.js';

const DashboardView = {
    render() {
        return `
            <div class="dashboard-view">
                <header style="margin-bottom: 2rem;">
                    <h1 style="font-size: 1.75rem; font-weight: 700;">Dashboard</h1>
                    <p style="color: var(--text-secondary);">Resumen general de asistencia para hoy.</p>
                </header>

                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem;">
                    <div class="card">
                        <div class="flex items-center gap-4">
                            <div style="width: 45px; height: 45px; border-radius: 12px; background-color: rgba(59, 130, 246, 0.1); color: var(--accent-color); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
                                <i class="fas fa-users"></i>
                            </div>
                            <div>
                                <span style="display: block; font-size: 0.875rem; color: var(--text-secondary);">Total Empleados</span>
                                <span style="display: block; font-size: 1.5rem; font-weight: 700;">${mockStats.totalEmployees}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="flex items-center gap-4">
                            <div style="width: 45px; height: 45px; border-radius: 12px; background-color: rgba(34, 197, 94, 0.1); color: #22c55e; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
                                <i class="fas fa-user-check"></i>
                            </div>
                            <div>
                                <span style="display: block; font-size: 0.875rem; color: var(--text-secondary);">Presentes Hoy</span>
                                <span style="display: block; font-size: 1.5rem; font-weight: 700;">${mockStats.presentToday}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="flex items-center gap-4">
                            <div style="width: 45px; height: 45px; border-radius: 12px; background-color: rgba(234, 179, 8, 0.1); color: #eab308; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
                                <i class="fas fa-user-clock"></i>
                            </div>
                            <div>
                                <span style="display: block; font-size: 0.875rem; color: var(--text-secondary);">Retrasos</span>
                                <span style="display: block; font-size: 1.5rem; font-weight: 700;">${mockStats.lateToday}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="flex items-center gap-4">
                            <div style="width: 45px; height: 45px; border-radius: 12px; background-color: rgba(239, 68, 68, 0.1); color: #ef4444; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
                                <i class="fas fa-user-xmark"></i>
                            </div>
                            <div>
                                <span style="display: block; font-size: 0.875rem; color: var(--text-secondary);">Ausentes</span>
                                <span style="display: block; font-size: 1.5rem; font-weight: 700;">${mockStats.absentToday}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="flex justify-between items-center" style="margin-bottom: 1.5rem;">
                        <h2 style="font-size: 1.25rem; font-weight: 600;">Registros Recientes</h2>
                        <a href="#attendance" class="nav-link" style="color: var(--accent-color); font-size: 0.875rem; font-weight: 500;" data-link>Ver todos</a>
                    </div>
                    
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; text-align: left;">
                            <thead>
                                <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-secondary); font-size: 0.875rem;">
                                    <th style="padding: 1rem 0;">Empleado</th>
                                    <th style="padding: 1rem 0;">Entrada</th>
                                    <th style="padding: 1rem 0;">Salida</th>
                                    <th style="padding: 1rem 0;">Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${mockAttendance.map(entry => `
                                    <tr style="border-bottom: 1px solid var(--border-color); font-size: 0.875rem;">
                                        <td style="padding: 1rem 0; font-weight: 500;">${entry.employee}</td>
                                        <td style="padding: 1rem 0;">${entry.checkIn}</td>
                                        <td style="padding: 1rem 0;">${entry.checkOut}</td>
                                        <td style="padding: 1rem 0;">
                                            <span style="padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; 
                                                background-color: ${entry.status === 'Puntual' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(234, 179, 8, 0.1)'}; 
                                                color: ${entry.status === 'Puntual' ? '#22c55e' : '#eab308'};">
                                                ${entry.status}
                                            </span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },

    init() {}
};

export default DashboardView;
