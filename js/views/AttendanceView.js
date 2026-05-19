import { mockAttendance } from '../data/mocks.js';

const AttendanceView = {
    render() {
        return `
            <div class="attendance-view">
                <header style="margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h1 style="font-size: 1.75rem; font-weight: 700;">Control de Asistencia</h1>
                        <p style="color: var(--text-secondary);">Historial detallado de entradas y salidas.</p>
                    </div>
                    <button style="padding: 0.75rem 1.5rem; background-color: var(--accent-color); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-plus"></i> Registrar Entrada
                    </button>
                </header>

                <div class="card">
                    <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
                        <input type="date" value="2026-05-18" style="padding: 0.5rem; border-radius: 8px; border: 1px solid var(--border-color); background-color: var(--bg-color); color: var(--text-primary);">
                        <select style="padding: 0.5rem; border-radius: 8px; border: 1px solid var(--border-color); background-color: var(--bg-color); color: var(--text-primary);">
                            <option>Todos los departamentos</option>
                            <option>IT</option>
                            <option>Diseño</option>
                        </select>
                    </div>

                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; text-align: left;">
                            <thead>
                                <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-secondary); font-size: 0.875rem;">
                                    <th style="padding: 1rem;">Fecha</th>
                                    <th style="padding: 1rem;">Empleado</th>
                                    <th style="padding: 1rem;">Entrada</th>
                                    <th style="padding: 1rem;">Salida</th>
                                    <th style="padding: 1rem;">Estado</th>
                                    <th style="padding: 1rem;">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${mockAttendance.map(entry => `
                                    <tr style="border-bottom: 1px solid var(--border-color); font-size: 0.875rem;">
                                        <td style="padding: 1rem;">${entry.date}</td>
                                        <td style="padding: 1rem; font-weight: 500;">${entry.employee}</td>
                                        <td style="padding: 1rem;">${entry.checkIn}</td>
                                        <td style="padding: 1rem;">${entry.checkOut}</td>
                                        <td style="padding: 1rem;">
                                            <span style="padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; 
                                                background-color: ${entry.status === 'Puntual' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(234, 179, 8, 0.1)'}; 
                                                color: ${entry.status === 'Puntual' ? '#22c55e' : '#eab308'};">
                                                ${entry.status}
                                            </span>
                                        </td>
                                        <td style="padding: 1rem;">
                                            <button class="icon-btn" style="font-size: 1rem;"><i class="fas fa-ellipsis-vertical"></i></button>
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

export default AttendanceView;
