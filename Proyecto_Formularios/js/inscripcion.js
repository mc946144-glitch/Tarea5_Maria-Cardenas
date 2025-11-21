// /js/inscripcion.js

// ⚠️ TUS CLAVES REALES DE EMAILJS
const SERVICE_ID_INSCRIPCION = "service_clur31a";      // ID de tu servicio de correo
const TEMPLATE_ID_INSCRIPCION = "template_b1f9i19"; // ID de tu plantilla de Inscripción
const TIMEOUT_SUCCESS = 8000; // 8 segundos para ocultar el mensaje de éxito

document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-inscripcion');
    const mensajeDiv = document.getElementById('mensaje-inscripcion');
    const submitBtn = formulario.querySelector('.submit-btn');

    formulario.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        // Bloquear botón y preparar la interfaz
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        mensajeDiv.className = 'mensaje-feedback loading';
        mensajeDiv.innerHTML = '⚙️ Procesando inscripción y enviando correo...';

        // Recolectar datos del formulario
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            // Usa el operador de encadenamiento opcional (?) para evitar errores
            course: formulario.querySelector('input[name="course"]:checked')?.value || 'No seleccionado',
            reply_to: document.getElementById('email').value // Requerido por EmailJS
        };

        // Envío del correo usando las constantes
        emailjs.send(SERVICE_ID_INSCRIPCION, TEMPLATE_ID_INSCRIPCION, formData)
            .then(function(response) {
                // 🟢 Éxito: Mensaje de confirmación visible
                mensajeDiv.className = 'mensaje-feedback success';
                mensajeDiv.innerHTML = `
                    ✅ ¡Te has inscrito correctamente!
                    <br>
                    <strong>¡Bienvenido/a ${formData.firstName}!</strong>
                    <br>
                    Hemos enviado la confirmación de tu curso (${formData.course}) a ${formData.email}.
                `;
                
                formulario.reset(); // Limpiar el formulario

                // Ocultar el mensaje después del tiempo definido
                setTimeout(() => {
                    mensajeDiv.innerHTML = '';
                    mensajeDiv.className = 'mensaje-feedback';
                }, TIMEOUT_SUCCESS);

            }, function(error) {
                // 🔴 Error: Muestra el mensaje de fallo
                mensajeDiv.className = 'mensaje-feedback error';
                mensajeDiv.innerHTML = `
                    ❌ Error al enviar la inscripción: ${error.text || error}.
                    <br>
                    Por favor, revisa tu conexión o la configuración de EmailJS.
                `;
            })
            .finally(() => {
                // Restablecer botón, pero solo si no hay un mensaje de éxito activo
                submitBtn.disabled = false;
                submitBtn.textContent = 'SIGN UP';
            });
    });
});