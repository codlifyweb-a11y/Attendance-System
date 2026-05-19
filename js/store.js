const initialState = {
    theme: localStorage.getItem('theme') || 'light',
    user: JSON.parse(localStorage.getItem('user')) || null,
    isSidebarCollapsed: false
};

const store = {
    state: { ...initialState },
    
    listeners: [],

    subscribe(listener) {
        this.listeners.push(listener);
    },

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.notify();
        
        // Persist theme
        if (newState.theme) {
            localStorage.setItem('theme', newState.theme);
            document.body.className = `${newState.theme}-theme`;
        }
        
        // Persist user
        if (newState.hasOwnProperty('user')) {
            localStorage.setItem('user', JSON.stringify(newState.user));
        }
    },

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    },

    toggleTheme() {
        const newTheme = this.state.theme === 'light' ? 'dark' : 'light';
        this.setState({ theme: newTheme });
    },

    login(username, role) {
        const user = { username, role, id: Date.now() };
        this.setState({ user });
    },

    logout() {
        this.setState({ user: null });
        window.location.hash = '#login';
    }
};

// Set initial theme on body
document.body.className = `${store.state.theme}-theme`;

export default store;
