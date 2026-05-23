const ReportsView = {
  render() {
    return /*html*/ `
            <div class="reports-view">
                <header style="margin-bottom: 2rem;">
                    <h1 style="font-size: 1.75rem; font-weight: 700;">Reportes y Estadísticas</h1>
                    <p style="color: var(--text-secondary);">Análisis visual del rendimiento de asistencia.</p>
                </header>

                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
                    <div class="card">
                        <h2 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1.5rem;">Asistencia Mensual</h2>
                        
                        <!-- Se mantiene el contenedor principal -->
                        <div style="height: 300px; display: flex; align-items: flex-end; justify-content: space-between; padding-top: 1rem;">
                            ${[65, 80, 75, 90, 85, 95, 70, 88, 92, 78, 82, 85]
                              .map(
                                (val, i) => /*html*/ `

                                <!-- Cambiamos a justify-content: flex-end y height: 100% para alinear desde abajo hacia arriba -->
                                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 0.5rem; height: 100%;">
                                    
                                    <!-- NUEVO: Aquí mostramos el número exacto sobre la barra -->
                                    <span style="font-size: 0.7rem; font-weight: 600; color: var(--text-secondary); opacity: ${i === 5 ? "1" : "0.7"};">
                                        ${val}%
                                    </span>
                                    
                                    <!-- La barra de color -->
                                    <div style="width: 70%; background-color: var(--accent-color); border-radius: 4px 4px 0 0; height: ${val}%; opacity: ${i === 5 ? "1" : "0.6"};"></div>
                                    
                                    <!-- La letra del mes -->
                                    <span style="font-size: 0.7rem; color: var(--text-secondary);">${["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}</span>
                                
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>

                    <div class="card">
                        <h2 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1.5rem;">Distribución</h2>
                        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                            <div>
                                <div class="flex justify-between" style="font-size: 0.875rem; margin-bottom: 0.5rem;">
                                    <span>Puntuales</span>
                                    <span style="font-weight: 600;">85%</span>
                                </div>
                                <div style="height: 8px; background-color: var(--bg-color); border-radius: 4px; overflow: hidden;">
                                    <div style="height: 100%; width: 85%; background-color: #22c55e;"></div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between" style="font-size: 0.875rem; margin-bottom: 0.5rem;">
                                    <span>Retrasos</span>
                                    <span style="font-weight: 600;">10%</span>
                                </div>
                                <div style="height: 8px; background-color: var(--bg-color); border-radius: 4px; overflow: hidden;">
                                    <div style="height: 100%; width: 10%; background-color: #eab308;"></div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between" style="font-size: 0.875rem; margin-bottom: 0.5rem;">
                                    <span>Ausencias</span>
                                    <span style="font-weight: 600;">5%</span>
                                </div>
                                <div style="height: 8px; background-color: var(--bg-color); border-radius: 4px; overflow: hidden;">
                                    <div style="height: 100%; width: 5%; background-color: #ef4444;"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-top: 1.5rem;">
                    <h2 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1.5rem;">Resumen por Departamento</h2>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                        <div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: 8px;">
                            <span style="display: block; color: var(--text-secondary); font-size: 0.875rem;">IT</span>
                            <span style="font-size: 1.25rem; font-weight: 700;">98.2%</span>
                        </div>
                        <div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: 8px;">
                            <span style="display: block; color: var(--text-secondary); font-size: 0.875rem;">Diseño</span>
                            <span style="font-size: 1.25rem; font-weight: 700;">94.5%</span>
                        </div>
                        <div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: 8px;">
                            <span style="display: block; color: var(--text-secondary); font-size: 0.875rem;">Ventas</span>
                            <span style="font-size: 1.25rem; font-weight: 700;">89.0%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
  },

  init() {},
};

export default ReportsView;
