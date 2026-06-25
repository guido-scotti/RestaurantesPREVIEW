// Efecto del Navbar al scrollear
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('bg-gastro-dark', 'shadow-md', 'py-4');
                navbar.classList.remove('bg-transparent', 'py-2');
            } else {
                navbar.classList.remove('bg-gastro-dark', 'shadow-md', 'py-4');
                navbar.classList.add('bg-transparent', 'py-2');
            }
        });

        // Menú Móvil
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');

        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        // Cerrar menú móvil al clickear links
        document.querySelectorAll('#mobile-menu a, #mobile-menu button').forEach(link => {
            link.addEventListener('click', () => menu.classList.add('hidden'));
        });

        // Lógica del Carrusel
        const carousel = document.getElementById('carousel');
        const btnPrev = document.getElementById('btn-prev');
        const btnNext = document.getElementById('btn-next');

        function getScrollAmount() {
            return carousel.firstElementChild.offsetWidth + 24; // ancho + gap
        }

        btnNext.addEventListener('click', () => {
            carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });

        btnPrev.addEventListener('click', () => {
            carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });

        // Lógica del Carrusel del Menú (Nuevo)
        const carouselMenu = document.getElementById('carousel-menu');
        const btnPrevMenu = document.getElementById('btn-prev-menu');
        const btnNextMenu = document.getElementById('btn-next-menu');

        function getScrollAmountMenu() {
            // Calculamos el ancho de la tarjeta del menú + el gap (24px)
            return carouselMenu.firstElementChild.offsetWidth + 24; 
        }

        if(btnNextMenu && carouselMenu) {
            btnNextMenu.addEventListener('click', () => {
                carouselMenu.scrollBy({ left: getScrollAmountMenu(), behavior: 'smooth' });
            });
            
            btnPrevMenu.addEventListener('click', () => {
                carouselMenu.scrollBy({ left: -getScrollAmountMenu(), behavior: 'smooth' });
            });
        }

        // Modal de Reservas
        const modal = document.getElementById('reserva-modal');
        const modalContent = document.getElementById('modal-content');

        function openModal() {
            // Pre-llenar fecha de hoy para UX
            document.getElementById('res-fecha').valueAsDate = new Date();
            
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                modalContent.classList.remove('scale-95');
                modalContent.classList.add('scale-100');
            }, 10);
        }

        function closeModal() {
            modal.classList.add('opacity-0');
            modalContent.classList.remove('scale-100');
            modalContent.classList.add('scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }

        // Clic fuera para cerrar modal
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Procesar formulario y enviar a WhatsApp
        function enviarReserva(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('res-nombre').value;
            const fecha = document.getElementById('res-fecha').value;
            const hora = document.getElementById('res-hora').value;
            const personas = document.getElementById('res-personas').value;
            
            // Formatear la fecha a dd/mm/yyyy para que se lea mejor
            const fechaObj = new Date(fecha + 'T00:00:00'); // Evitar problema de zona horaria
            const fechaFormateada = fechaObj.toLocaleDateString('es-AR');

            const mensaje = `¡Hola! Me gustaría hacer una reserva de mesa.%0A%0A*Datos de reserva:*%0A👤 Nombre: ${nombre}%0A📅 Fecha: ${fechaFormateada}%0A⏰ Hora: ${hora}%0A👥 Cantidad: ${personas}%0A%0A¿Me confirman si hay disponibilidad? ¡Gracias!`;
            
            // Número del restaurante
            const numeroResto = "5491100000000"; 
            window.open(`https://wa.me/${numeroResto}?text=${mensaje}`, '_blank');
            
            closeModal();
        }