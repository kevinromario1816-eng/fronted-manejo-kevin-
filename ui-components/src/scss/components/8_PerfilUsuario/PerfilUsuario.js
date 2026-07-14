/**
 * PerfilUsuario.js
 * 
 * Controlador de interactividad para el menú desplegable del Perfil de Usuario.
 * Permite alternar la visibilidad de las opciones del perfil y cerrar el menú si el usuario hace clic fuera.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Obtener referencias de los elementos del disparador y el panel desplegable
    const trigger = document.getElementById('profile-widget-trigger');
    const dropdown = document.getElementById('profile-dropdown-menu');

    // Detener la ejecución si alguno de los elementos no está presente en la página actual
    if (!trigger || !dropdown) return;

    // Escuchar clics en el widget del perfil para alternar el menú
    trigger.addEventListener('click', (e) => {
        // Detener la propagación para evitar que el listener global de clics (document) lo cierre de inmediato
        e.stopPropagation();
        
        // Alternar clases de estado activo
        trigger.classList.toggle('active');
        dropdown.classList.toggle('show');
    });

    // Cerrar el menú desplegable de manera automática si el usuario hace clic fuera de la zona del perfil
    document.addEventListener('click', (e) => {
        // Si el elemento cliqueado no es parte del disparador ni del menú de opciones
        if (!trigger.contains(e.target) && !dropdown.contains(e.target)) {
            trigger.classList.remove('active');
            dropdown.classList.remove('show');
        }
    });
});
