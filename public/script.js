document.addEventListener('DOMContentLoaded', () => {
    const userForm = document.getElementById('user-form');
    const userList = document.getElementById('user-list');
    const userInput = document.getElementById('usuario');

    async function fetchUsers() {
        const response = await fetch('/usuarios');
        const users = await response.json();
        
        userList.innerHTML = '';
        
        users.forEach(user => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${user.nombre}</td>
                <td>${user.usuario}</td>
                <td>${user.email}</td>
                <td>
                    <button class="delete-btn" data-user="${user.usuario}">Eliminar</button>
                </td>
            `;
            userList.appendChild(tr);
        });
    }

    
    userForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const usuario = document.getElementById('usuario').value;
        const email = document.getElementById('email').value;
        const contrasena = document.getElementById('contrasena').value;

        const response = await fetch('/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ nombre, usuario, email, contrasena }),
        });

        if (response.ok) {
            userForm.reset(); 
            fetchUsers(); 
            alert('Error al crear el usuario.');
        }
    });

    
    userList.addEventListener('click', async (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const usuario = e.target.dataset.user;
            
            if (confirm(`¿Estás seguro de que quieres eliminar a ${usuario}?`)) {
                const response = await fetch(`/usuarios/${usuario}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    fetchUsers(); 
                } else {
                    alert('Error al eliminar el usuario.');
                }
            }
        }
    });

    fetchUsers();
});