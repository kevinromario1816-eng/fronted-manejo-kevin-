/**
 * Paginador.js
 * 
 * Controlador lógico interactivo para el componente de paginación.
 * Gestiona el cálculo de rangos de registros y la actualización de estados de los botones.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Variables de configuración de estado
    let currentPage = 2; // Página de inicio para demostración
    let pageSize = 10;   // Elementos por página por defecto
    const totalItems = 120; // Total de registros simulados
    const totalPages = Math.ceil(totalItems / pageSize); // Calcular total de páginas

    // Buscar referencias en el DOM
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const pageButtons = document.querySelectorAll('.page-btn[data-page]');
    const infoText = document.getElementById('paginator-info-text');
    const sizeSelect = document.getElementById('page-size-select');

    /**
     * Función principal para recalcular y renderizar los estados del paginador
     */
    function updatePaginator() {
        // 1. Calcular el rango inicial y final de los registros que se están mostrando
        const start = (currentPage - 1) * pageSize + 1;
        const end = Math.min(currentPage * pageSize, totalItems);
        
        // Actualizar el texto descriptivo
        if (infoText) {
            infoText.textContent = `Mostrando ${start} - ${end} de ${totalItems} elementos`;
        }

        // 2. Controlar la deshabilitación del botón 'Anterior' (si estamos en la pág. 1)
        if (prevBtn) {
            prevBtn.disabled = currentPage === 1;
        }
        
        // Controlar la deshabilitación del botón 'Siguiente' (si estamos en la última pág.)
        if (nextBtn) {
            nextBtn.disabled = currentPage === totalPages;
        }

        // 3. Recorrer los botones numéricos y aplicar clase active a la página seleccionada
        pageButtons.forEach(btn => {
            const pageNum = parseInt(btn.getAttribute('data-page'));
            if (pageNum === currentPage) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Escuchar clics en los botones numéricos de página
    pageButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentPage = parseInt(btn.getAttribute('data-page'));
            updatePaginator();
        });
    });

    // Acción para el botón 'Anterior'
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                updatePaginator();
            }
        });
    }

    // Acción para el botón 'Siguiente'
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                updatePaginator();
            }
        });
    }

    // Escuchar cambios en la cantidad de elementos por página
    if (sizeSelect) {
        sizeSelect.addEventListener('change', (e) => {
            pageSize = parseInt(e.target.value);
            currentPage = 1; // Reiniciar siempre a la página 1 tras cambiar el tamaño
            updatePaginator();
        });
    }

    // Inicializar la vista del paginador al cargar el documento
    updatePaginator();
});
