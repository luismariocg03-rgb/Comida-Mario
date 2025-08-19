document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('header');
    const menuHamburguesa = document.getElementById('menu-hamburguesa');
    const navBar = document.querySelector('.nav-bar');

    // --- 1. Header con scroll ---
    // Cambia el fondo del header al hacer scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Navegación móvil ---
    // Muestra u oculta el menú al hacer clic en el ícono de hamburguesa
    menuHamburguesa.addEventListener('click', () => {
        navBar.classList.toggle('active');
    });

    // Cierra el menú móvil al hacer clic en un enlace
    document.querySelectorAll('.nav-bar a').forEach(link => {
        link.addEventListener('click', () => {
            navBar.classList.remove('active');
        });
    });

    // --- 3. Validación del formulario ---
    const formulario = document.getElementById('formulario-contacto');
    const mensajeEstado = document.getElementById('form-mensaje-estado');

    formulario.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita el envío real del formulario

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();

        // Validación simple
        if (nombre === '' || email === '' || mensaje === '') {
            mensajeEstado.textContent = 'Por favor, completa todos los campos.';
            mensajeEstado.style.color = 'red';
            return;
        }

        // Simulación de envío exitoso
        mensajeEstado.textContent = '¡Gracias por tu mensaje! Te contactaremos pronto.';
        mensajeEstado.style.color = 'green';
        
        // Limpiar el formulario después del envío
        formulario.reset();

        // Ocultar el mensaje después de 5 segundos
        setTimeout(() => {
            mensajeEstado.textContent = '';
        }, 5000);
    });

});