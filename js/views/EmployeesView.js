import { mockEmployees } from '../data/mocks.js';

const EmployeesView = {
    render() {
        return `
            <div class="employees-view">
                <header style="margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h1 style="font-size: 1.75rem; font-weight: 700;">Directorio de Empleados</h1>
                        <p style="color: var(--text-secondary);">Gestiona la información del personal.</p>
                    </div>
                    <button style="padding: 0.75rem 1.5rem; background-color: var(--accent-color); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                        <i class="fas fa-plus"></i> Nuevo Empleado
                    </button>
                </header>

                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
                    ${mockEmployees.map(emp => `
                        <div class="card">
                            <div class="flex justify-between items-start" style="margin-bottom: 1rem;">
                                <div class="avatar" style="width: 50px; height: 50px; font-size: 1.25rem;">${emp.name.charAt(0)}</div>
                                <span style="padding: 0.25rem 0.5rem; border-radius: 6px; font-size: 0.7rem; font-weight: 700; background-color: var(--bg-color); color: var(--text-secondary); border: 1px solid var(--border-color);">
                                    ${emp.department}
                                </span>
                            </div>
                            <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.25rem;">${emp.name}</h3>
                            <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 1rem;">${emp.position}</p>
                            <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid var(--border-color);">
                                <span style="font-size: 0.75rem; color: var(--text-secondary);">
                                    Estado: <span style="color: ${emp.status === 'Presente' ? '#22c55e' : emp.status === 'Ausente' ? '#ef4444' : '#eab308'}; font-weight: 600;">${emp.status}</span>
                                </span>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="icon-btn"><i class="fas fa-envelope"></i></button>
                                    <button class="icon-btn"><i class="fas fa-pen-to-square"></i></button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    init() {}
};

export default EmployeesView;
