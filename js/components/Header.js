import store from '../store.js';

const Header = {
    render() {
        const { user, theme } = store.state;
        const initial = user?.username ? user.username.charAt(0).toUpperCase() : 'U';

        return `
            <header class="header">
                <div class="search-bar">
                    <i class="fas fa-search text-secondary"></i>
                    <input type="text" placeholder="Buscar registros...">
                </div>
                
                <div class="header-actions">
                    <button id="theme-toggle" class="icon-btn" title="Cambiar tema">
                        <i class="fas ${theme === 'light' ? 'fa-moon' : 'fa-sun'}"></i>
                    </button>
                    
                    <button class="icon-btn">
                        <i class="fas fa-bell"></i>
                        <span style="position: absolute; top: 5px; right: 5px; width: 8px; height: 8px; background-color: #ef4444; border-radius: 50%;"></span>
                    </button>
                    
                    <div class="profile-dropdown">
                        <div class="avatar">${initial}</div>
                        <div class="user-info">
                            <span class="name">${user?.username || 'Usuario'}</span>
                            <span class="role">${user?.role || 'Personal'}</span>
                        </div>
                        <i class="fas fa-chevron-down" style="font-size: 0.75rem; color: var(--text-secondary);"></i>
                    </div>
                </div>
            </header>
        `;
    },

    init() {
        document.getElementById('theme-toggle')?.addEventListener('click', () => {
            store.toggleTheme();
            // Re-render header to update icon (SPA style)
            // In a real framework this would be automatic. 
            // Here we can just manually update the icon for now or rely on full re-render
            const icon = document.querySelector('#theme-toggle i');
            if (icon) {
                icon.className = `fas ${store.state.theme === 'light' ? 'fa-moon' : 'fa-sun'}`;
            }
        });
    }
};

export default Header;
