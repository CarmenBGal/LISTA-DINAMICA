const boton = document.getElementById('boton');
const lista = document.getElementById('lista');
const input = document.getElementById('tarea');
boton.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = input.value; // texto del campo

    const botonEliminar = document.createElement('button');
    botonEliminar.textContent = 'Eliminar';

    botonEliminar.addEventListener('click', () => {
        li.remove(); // Borra 
    });
    li.appendChild(botonEliminar);
    lista.appendChild(li);

    // Limpia el campo
    input.value = '';
});