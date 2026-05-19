import store from '../store.js';

const LoginView = {
    render() {
        return `
            <div class="login-container" style="display: flex; height: 100vh; align-items: center; justify-content: center; background-color: var(--bg-color);">
                <div class="card" style="width: 100%; max-width: 400px; padding: 2.5rem;">
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <div class="logo-icon" style="margin: 0 auto 1rem; width: 50px; height: 50px; font-size: 1.5rem;">
                            <i class="fas fa-clock"></i>
                        </div>
                        <h1 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Bienvenido de nuevo</h1>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Ingresa tus credenciales para acceder</p>
                    </div>
                    
                    <form id="login-form">
                        <div style="margin-bottom: 1.25rem;">
                            <label style="display: block; font-size: 0.875rem; font-weight: 500; margin-bottom: 0.5rem;">Usuario</label>
                            <input type="text" id="username" placeholder="admin o empleado" required 
                                style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background-color: var(--bg-color); color: var(--text-primary);">
                        </div>
                        
                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-size: 0.875rem; font-weight: 500; margin-bottom: 0.5rem;">Contraseña</label>
                            <input type="password" id="password" value="123456" required 
                                style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border-color); background-color: var(--bg-color); color: var(--text-primary);">
                        </div>
                        
                        <button type="submit" style="width: 100%; padding: 0.75rem; background-color: var(--accent-color); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: opacity 0.2s;">
                            Iniciar Sesión
                        </button>
                    </form>
                    
                    <div style="margin-top: 1.5rem; text-align: center;">
                        <p style="font-size: 0.875rem; color: var(--text-secondary);">¿Olvidaste tu contraseña? <a href="#" style="color: var(--accent-color); text-decoration: none;">Contactar soporte</a></p>
                    </div>
                </div>
            </div>
        `;
    },

    init() {
        const form = document.getElementById('login-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value.toLowerCase();
            const role = username === 'admin' ? 'Administrador' : 'Empleado';
            
            store.login(username, role);
            window.location.hash = '#dashboard';
        });
    }
};

export default LoginView;
