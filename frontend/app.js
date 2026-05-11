const API = " https://crud-app-ejm7.onrender.com";
const PORT = process.env.PORT || 3000;

let editId = null;

// Obtener usuarios
async function getUsers() {

  const response = await fetch(API);
  const users = await response.json();

  const userList = document.getElementById("userList");

  userList.innerHTML = "";

  users.forEach(user => {

    userList.innerHTML += `
      <li>
        ${user.name} - ${user.email}

        <button onclick="editUser(${user.id}, '${user.name}', '${user.email}')">
          Editar
        </button>

        <button onclick="deleteUser(${user.id})">
          Eliminar
        </button>
      </li>
    `;
  });
}

// Guardar o actualizar usuario
async function saveUser() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  // UPDATE
  if (editId) {

    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email
      })
    });

    editId = null;

    document.getElementById("saveBtn").innerText = "Guardar";

  } else {

    // CREATE
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email
      })
    });
  }

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";

  getUsers();
}

// Editar usuario
function editUser(id, name, email) {

  editId = id;

  document.getElementById("name").value = name;
  document.getElementById("email").value = email;

  document.getElementById("saveBtn").innerText = "Actualizar";
}

// Eliminar usuario
async function deleteUser(id) {

  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  getUsers();
}

getUsers();
