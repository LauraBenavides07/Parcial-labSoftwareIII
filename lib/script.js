const form = document.getElementById('paciente-form');
const inputNombre = document.getElementById('nombre-paciente');
const selectMedico = document.getElementById('select-medico');
const selectPrioridad = document.getElementById('select-prioridad');
const contenedor = document.getElementById('contenedor-tarjetas');
const mensajeError = document.getElementById('mensaje-error');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validamos que el nombre contenga más de 3 caracteres, y que se haya seleccionado un médico y su prioridad
    const nombrePaciente = inputNombre.value.trim();
    const medicoSeleccionado = selectMedico.value;
    const prioridadSeleccionada = selectPrioridad.value;
    
    // Para limpiar el mensaje anterior
    mensajeError.textContent = '';
    mensajeError.classList.remove('activo');
    
    // Validamos el nombre del paciente
    if (nombrePaciente.length < 3) {
        mostrarError('Error: El nombre debe tener al menos 3 caracteres');
        return;
    }
    
    // Validar que se haya seleccionado un médico
    if (!medicoSeleccionado) {
        mostrarError('Error: Debe seleccionar un médico');
        return;
    }
    
    // Validar que se haya seleccionado una prioridad
    if (!prioridadSeleccionada) {
        mostrarError('Error: Debe seleccionar una prioridad');
        return;
    }
    
    // Creamos la tarjeta con la información del paciente
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';
    
    
    // Agregamos clase de urgencia si la prioridad seleccionada es "Urgencia"
    if (prioridadSeleccionada === 'Urgencia') {
        tarjeta.classList.add('urgencia');
    }
    
    // Mostramos la información del paciente en la tarjeta
    tarjeta.innerHTML = `
        <p class="nombre-paciente"><strong>Paciente:</strong> ${nombrePaciente}</p>
        <p class="medico-asignado"><strong>Médico:</strong> ${medicoSeleccionado}</p>
        <p class="prioridad"><strong>Prioridad:</strong> ${prioridadSeleccionada}</p>
        <!-- Botón para dar de alta a un paciente -->
        <button class="btn-dar-alta" onclick="darDeAlta(this)">Dar de Alta</button>
    `;
    
    contenedor.appendChild(tarjeta);
    
    // Limpiamos el formulario después de agregar la tarjeta
    inputNombre.value = '';
    selectMedico.value = '';
    selectPrioridad.value = '';
});

// Función para mostrar los diferentes mensajes de error
function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.classList.add('activo');
    
    // Contador para ocultar el mensaje de error después de 5 segundos
    setTimeout(() => { 
        mensajeError.textContent = ''; 
        mensajeError.classList.remove('activo');
    }, 5000);
}

// Función para dar de alta a un paciente, removiendo su tarjeta del DOM
function darDeAlta(boton) {
    // Se remueve la tarjeta del paciente utilizando el botón como referencia
    const tarjeta = boton.parentElement;
    tarjeta.remove();
}
