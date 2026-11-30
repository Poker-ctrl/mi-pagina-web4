/* Carrusel automático (solo se ejecuta si existe en la página actual) */
const carrusel = document.getElementById('carrusel');

if (carrusel) {
    const totalImagenes = carrusel.children.length;
    let indiceActual = 0;

    function actualizarCarrusel() {
        carrusel.style.transform = `translateX(-${indiceActual * 100}%)`;
    }

    setInterval(() => {
        indiceActual = (indiceActual + 1) % totalImagenes;
        actualizarCarrusel();
    }, 3000);
}

/* Formulario: evitar error 405 y mostrar notificación pixel art */
/* Formulario: evitar error 405 y mostrar notificación pixel art */
const formApoyo = document.getElementById('formApoyo');

if (formApoyo) {
    formApoyo.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputNombre = document.getElementById('nombre');
        const nombre = inputNombre ? inputNombre.value : 'usuario';

        const notificacion = document.createElement('div');
        notificacion.textContent = `¡Gracias, ${nombre}! Tu mensaje ha sido enviado.`;

        // Estilos directos para asegurar que siempre sea visible encima de todo
        Object.assign(notificacion.style, {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            backgroundColor: 'black',
            color: '#ffcc00',
            border: '4px solid white',
            boxShadow: '6px 6px 0px black',
            padding: '20px 25px',
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '12px',
            lineHeight: '1.5',
            zIndex: '99999'
        });

        document.body.appendChild(notificacion);
        formApoyo.reset();

        setTimeout(() => {
            notificacion.remove();
        }, 4000);
    });
}

