import store from "../store.js";

const Sidebar = {
  render() {
    const hash = window.location.hash || "#dashboard";
    const items = [
      { hash: "#dashboard", label: "Dashboard", icon: "fa-chart-pie" },
      { hash: "#attendance", label: "Asistencia", icon: "fa-calendar-check" },
      { hash: "#employees", label: "Empleados", icon: "fa-users" },
      { hash: "#reports", label: "Reportes", icon: "fa-file-lines" },
    ];

    return `
            <aside class="sidebar">
                <div class="logo-container">
                    <div class="logo-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <span class="logo-text">Attendly</span>
                </div>
                <ul class="nav-links">
                    ${items
                      .map(
                        (item) => `
                        <li class="nav-item">
                            <a href="${item.hash}" class="nav-link ${hash === item.hash ? "active" : ""}" data-link>
                                <i class="fas ${item.icon}"></i>
                                <span>${item.label}</span>
                            </a>
                        </li>
                    `,
                      )
                      .join("")}
                </ul>
                <div class="p-4 mt-auto" style="display: flex; justify-content: center;">
                    <button id="logout-btn" class="nav-link text-logout" style="width: 90%; border: none; cursor: pointer;">
                        <i class="fas fa-right-from-bracket"></i>
                        <span>Cerrar Sesión</span>
                    </button>
                </div>
            </aside>
        `;
  },

  init() {
    document.getElementById("logout-btn")?.addEventListener("click", () => {
      store.logout();
    });
  },
};

export default Sidebar;
