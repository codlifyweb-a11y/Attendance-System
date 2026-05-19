export const mockUsers = [
    { id: 1, username: 'admin', role: 'Administrador', avatar: 'A' },
    { id: 2, username: 'empleado', role: 'Empleado', avatar: 'E' }
];

export const mockEmployees = [
    { id: 1, name: 'Juan Pérez', position: 'Desarrollador Senior', department: 'IT', status: 'Presente' },
    { id: 2, name: 'María García', position: 'Diseñadora UI/UX', department: 'Diseño', status: 'Ausente' },
    { id: 3, name: 'Carlos López', position: 'Gerente de Proyecto', department: 'Administración', status: 'Presente' },
    { id: 4, name: 'Ana Martínez', position: 'QA Engineer', department: 'IT', status: 'Retraso' },
    { id: 5, name: 'Luis Rodríguez', position: 'Analista de Datos', department: 'BI', status: 'Presente' },
];

export const mockAttendance = [
    { id: 101, employee: 'Juan Pérez', date: '2026-05-18', checkIn: '08:55 AM', checkOut: '05:30 PM', status: 'Puntual' },
    { id: 102, employee: 'Carlos López', date: '2026-05-18', checkIn: '09:02 AM', checkOut: '06:15 PM', status: 'Puntual' },
    { id: 103, employee: 'Ana Martínez', date: '2026-05-18', checkIn: '09:45 AM', checkOut: '--:--', status: 'Retraso' },
    { id: 104, employee: 'Luis Rodríguez', date: '2026-05-18', checkIn: '08:45 AM', checkOut: '--:--', status: 'Puntual' },
];

export const mockStats = {
    totalEmployees: 45,
    presentToday: 38,
    lateToday: 4,
    absentToday: 3
};
