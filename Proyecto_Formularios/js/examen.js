// /js/examen.js

// ⚠️ REEMPLAZA CON TUS CLAVES REALES DE EMAILJS
const SERVICE_ID_EXAMEN = "service_clur31a";    // ID de tu servicio de correo
const TEMPLATE_ID_EXAMEN = "template_l67h94p";   // ID de tu plantilla de Examen

document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-examen');
    const mensajeDiv = document.getElementById('mensaje-examen');
    const submitBtn = formulario.querySelector('.submit-btn');

    formulario.addEventListener('submit', function(e) {
        e.preventDefault();

        // Bloquear botón y preparar la interfaz
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        mensajeDiv.className = 'mensaje-feedback loading';
        mensajeDiv.innerHTML = '⚙️ Procesando respuestas y enviando correo...';

        // Recolectar datos del examen
        const formData = {
            // Asume que necesitas un campo de email en el examen para enviar la confirmación
            // Tendrías que añadir un <input type="email"> al examen.html para esto.
            // Usaremos un valor ficticio para el envío de EmailJS si no tienes el campo:
            email: "ejemplo@tuproyecto.com", 
            
            // Recolectar las respuestas
            p1_respuesta: formulario.querySelector('input[name="p1"]:checked')?.value || 'No contestada',
            p2_respuesta: formulario.querySelector('input[name="p2"]:checked')?.value || 'No contestada',
            p3_respuesta: document.getElementById('p3_respuesta').value,
            p4_respuesta: formulario.querySelector('input[name="p4"]:checked')?.value || 'No contestada',
            p5_respuesta: formulario.querySelector('input[name="p5"]:checked')?.value || 'No contestada',
        };

        // Enviar el correo con las respuestas
        emailjs.send("service_clur31a", "template_l67h94p", formData)
            .then(function(response) {
                // Éxito
                mensajeDiv.className = 'mensaje-feedback success';
                mensajeDiv.innerHTML = `
                    ✅ ¡Examen enviado con éxito!
                    Tus respuestas han sido recibidas. Recibirás tu resultado por correo pronto.
                `;
                formulario.reset();
            }, function(error) {
                // Error
                mensajeDiv.className = 'mensaje-feedback error';
                mensajeDiv.innerHTML = `
                    ❌ Error al enviar el examen: ${error.text || error}.
                    <br>
                    Verifica la configuración de EmailJS.
                `;
            })
            .finally(() => {
                // Restablecer botón
                submitBtn.disabled = false;
                submitBtn.textContent = 'ENVIAR';
            });
    });
});