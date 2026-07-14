/**
 * Input.js
 * 
 * Controlador de interactividad para los elementos de entrada (Inputs).
 * Implementa la funcionalidad de mostrar/ocultar contraseñas y otros comportamientos dinámicos.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Buscar el botón de alternancia de contraseña y el input correspondiente en el DOM
    const togglePasswordBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password-input');

    // Verificar si ambos elementos existen en la página para evitar errores de referencia nula
    if (togglePasswordBtn && passwordInput) {
        // Escuchar el evento de clic en el icono del ojo
        togglePasswordBtn.addEventListener('click', () => {
            // Evaluar si el tipo actual es 'password'
            const isPassword = passwordInput.getAttribute('type') === 'password';
            
            // Cambiar el atributo 'type' dinámicamente entre 'text' y 'password'
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            
            // Alternar los iconos de Boxicons: 'bx-hide' (ojo cerrado) y 'bx-show' (ojo abierto)
            togglePasswordBtn.classList.toggle('bx-hide');
            togglePasswordBtn.classList.toggle('bx-show');
        });
    }
});
