// /js/script_bienvenida.js

document.addEventListener('DOMContentLoaded', () => {
    const contenedorBienvenida = document.getElementById('bienvenida-usuario');
    // Usamos 'nombreCompletoUsuario' como clave para guardar nombre y apellido
    let nombreCompleto = localStorage.getItem('nombreCompletoUsuario');

    if (!nombreCompleto) {
        // Pide Nombre y Apellido
        const nombre = prompt("¡Bienvenido/a! Por favor, ingresa tu Nombre:");
        const apellido = prompt("Ahora, ingresa tu Apellido:");
        
        if (nombre && apellido) {
            nombreCompleto = `${nombre.trim()} ${apellido.trim()}`.toUpperCase();
            localStorage.setItem('nombreCompletoUsuario', nombreCompleto);
        } else {
            nombreCompleto = "Invitado/a";
        }
    }

    // Mostrar el mensaje
    contenedorBienvenida.innerHTML = `
        <p class="bienvenida-texto">Hola, <strong>${nombreCompleto}</strong>. Estamos listos para comenzar.</p>
    `;
});