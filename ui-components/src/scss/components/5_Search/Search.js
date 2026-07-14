/**
 * Search.js
 * 
 * Controlador de interactividad para el componente de búsqueda.
 * Permite filtrar coincidencias y controlar el comportamiento de autocompletado y borrado.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Obtener referencias de los elementos clave en el DOM
    const searchInput = document.getElementById('search-input-field');
    const searchClear = document.getElementById('search-clear');
    const suggestionsBox = document.getElementById('search-suggestions-box');
    const suggestionItems = document.querySelectorAll('.suggestion-item');

    // Salir del script si el input no se encuentra en el documento actual
    if (!searchInput) return;

    // Escuchar el evento de entrada de texto (tipeo del usuario)
    searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        
        // Si hay contenido escrito
        if (val.length > 0) {
            // Mostrar botón para limpiar (X) y desplegar sugerencias
            searchClear.style.display = 'block';
            suggestionsBox.classList.add('show');
            
            // Filtrar sugerencias de forma simple
            suggestionItems.forEach(item => {
                const text = item.querySelector('span').textContent.toLowerCase();
                
                // Si la sugerencia contiene la palabra buscada, se muestra; de lo contrario se oculta
                if (text.includes(val.toLowerCase())) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        } else {
            // Ocultar elementos si el buscador queda vacío
            searchClear.style.display = 'none';
            suggestionsBox.classList.remove('show');
        }
    });

    // Limpiar el contenido al presionar el botón de borrado (X)
    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        suggestionsBox.classList.remove('show');
        searchInput.focus(); // Retornar el cursor al buscador automáticamente
    });

    // Mostrar el cuadro de sugerencias inmediatamente cuando el input toma el foco
    searchInput.addEventListener('focus', () => {
        suggestionsBox.classList.add('show');
    });

    // Seleccionar una sugerencia al hacer clic sobre ella
    suggestionItems.forEach(item => {
        item.addEventListener('click', () => {
            const val = item.getAttribute('data-value');
            searchInput.value = val; // Rellenar buscador con el valor del ítem
            searchClear.style.display = 'block';
            suggestionsBox.classList.remove('show'); // Ocultar el dropdown
        });
    });

    // Cerrar el panel de sugerencias automáticamente si el usuario hace clic fuera de la zona de búsqueda
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            suggestionsBox.classList.remove('show');
        }
    });
});
