// main.js

// 🔗 URL del backend en Render
const API_URL = 'https://servidor-bbva.onrender.com';

document.querySelector('#app').innerHTML = `
  <style>
    :root {
      --primary: #0057b8; /* estilo BBVA aproximado */
      --primary-dark: #003f80;
      --bg: #f4f6f9;
      --text: #222;
      --sidebar-width: 240px;
    }

    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      height: 100%;
      width: 100%;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: var(--bg);
      color: var(--text);
    }

    body {
      overflow: hidden;
    }

    .app-root {
      display: flex;
      height: 100vh;
      width: 100vw;
    }

    /* SIDEBAR */

    .sidebar {
      width: var(--sidebar-width);
      background: #ffffff;
      border-right: 1px solid rgba(0,0,0,0.08);
      display: flex;
      flex-direction: column;
      padding: 10px 0;
      position: relative;
      z-index: 10;
      transition: transform 0.2s ease-out;
    }

    .sidebar-header {
      padding: 0 16px 12px 16px;
      border-bottom: 1px solid rgba(0,0,0,0.05);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .sidebar-logo {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: linear-gradient(135deg, var(--primary), var(--primary-dark));
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: bold;
      font-size: 16px;
    }

    .sidebar-title {
      display: flex;
      flex-direction: column;
    }

    .sidebar-title-main {
      font-size: 15px;
      font-weight: 600;
    }

    .sidebar-title-sub {
      font-size: 11px;
      color: #666;
    }

    .sidebar-menu {
      margin-top: 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 0 8px;
    }

    .menu-item {
      border-radius: 8px;
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-size: 14px;
      color: #444;
      border: 1px solid transparent;
    }

    .menu-item:hover {
      background: rgba(0, 87, 184, 0.06);
    }

    .menu-item.active {
      background: rgba(0, 87, 184, 0.12);
      border-color: rgba(0, 87, 184, 0.3);
      color: var(--primary-dark);
      font-weight: 600;
    }

    .menu-icon {
      width: 18px;
      text-align: center;
      font-size: 16px;
    }

    /* HEADER SUPERIOR */

    .main-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .topbar {
      height: 50px;
      background: #ffffff;
      border-bottom: 1px solid rgba(0,0,0,0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
    }

    .topbar-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-menu {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: rgba(0,0,0,0.04);
      display: none; /* se muestra en móvil */
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .btn-menu span {
      font-size: 18px;
    }

    .topbar-title {
      font-size: 15px;
      font-weight: 600;
    }

    .topbar-right {
      font-size: 12px;
      color: #777;
    }

    /* CONTENIDO PRINCIPAL */

    .content {
      flex: 1;
      padding: 12px;
      overflow: auto;
    }

    .view {
      display: none;
    }

    .view.active {
      display: block;
    }

    .card {
      background: #ffffff;
      border-radius: 12px;
      padding: 14px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.05);
      margin-bottom: 12px;
    }

    .card-title {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 10px;
    }

    label {
      display: block;
      font-size: 13px;
      margin-top: 8px;
      margin-bottom: 2px;
      color: #555;
    }

    input, textarea, select {
      width: 100%;
      padding: 6px 8px;
      border-radius: 8px;
      border: 1px solid rgba(0,0,0,0.15);
      font-size: 13px;
      outline: none;
    }

    input:focus, textarea:focus, select:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(0,87,184,0.15);
    }

    .btn-primary {
      margin-top: 12px;
      background: var(--primary);
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
    }

    .btn-primary:hover {
      background: var(--primary-dark);
    }

    /* botón peligro (vaciar DB) */
    .btn-danger {
      background: #b00020;
    }

    .btn-danger:hover {
      background: #7f0016;
    }

    .small-text {
      font-size: 12px;
      color: #777;
      margin-top: 6px;
    }

    /* TABLA SIMPLE PARA USUARIOS */

    .users-list {
      font-size: 13px;
    }

    .users-list-header,
    .users-list-row {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 8px;
      padding: 6px 0;
      border-bottom: 1px solid rgba(0,0,0,0.05);
    }

    .users-list-header {
      font-weight: 600;
      font-size: 12px;
      color: #666;
    }

    /* RESPONSIVE (modo móvil) */

    @media (max-width: 768px) {
      .sidebar {
        position: absolute;
        height: 100%;
        transform: translateX(-100%);
        background: #ffffff;
        box-shadow: 2px 0 8px rgba(0,0,0,0.15);
      }

      .sidebar.open {
        transform: translateX(0);
      }

      .btn-menu {
        display: flex;
      }

      .app-root {
        position: relative;
      }

      .backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0,0,0,0.3);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease-out;
        z-index: 5;
      }

      .backdrop.visible {
        opacity: 1;
        pointer-events: auto;
      }
    }
  </style>

  <div class="app-root">
    <!-- Menú lateral -->
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-logo">B</div>
        <div class="sidebar-title">
          <span class="sidebar-title-main">Intranet BBVA</span>
          <span class="sidebar-title-sub">Gestión de sorteos</span>
        </div>
      </div>

      <div class="sidebar-menu">
        <div class="menu-item active" data-view="registro">
          <div class="menu-icon">📝</div>
          <div>Registro</div>
        </div>
        <div class="menu-item" data-view="usuarios">
          <div class="menu-icon">👥</div>
          <div>Usuarios</div>
        </div>
      </div>
    </aside>

    <!-- Backdrop para móvil -->
    <div class="backdrop" id="backdrop"></div>

    <!-- Zona principal -->
    <div class="main-area">
      <div class="topbar">
        <div class="topbar-left">
          <button class="btn-menu" id="btn-menu">
            <span>☰</span>
          </button>
          <div class="topbar-title">Intranet BBVA</div>
        </div>
        <div class="topbar-right">
          Versión demo • Menú Registro / Usuarios
        </div>
      </div>

      <div class="content">
        <!-- Vista Registro -->
        <section class="view active" id="view-registro">
          <div class="card">
            <div class="card-title">Registro de participante</div>

            <label for="reg-nombre">Nombre completo</label>
            <input id="reg-nombre" type="text" autocomplete="off" />

            <label for="reg-dni">DNI</label>
            <input id="reg-dni" type="text" autocomplete="off" />

            <label for="reg-telefono">Teléfono</label>
            <input id="reg-telefono" type="text" autocomplete="off" />

            <label for="reg-ticket">Número de ticket</label>
            <input id="reg-ticket" type="text" autocomplete="off" />

            <button class="btn-primary" id="btn-registrar">
              Guardar registro
            </button>

            <div class="small-text" id="reg-msg">
              Los datos se guardan en la base de datos del servidor.
            </div>
          </div>
        </section>

        <!-- Vista Usuarios -->
        <section class="view" id="view-usuarios">
          <div class="card">
            <div class="card-title">Listado de usuarios</div>

            <!-- Botón para vaciar la tabla de usuarios -->
            <button class="btn-primary btn-danger" id="btn-vaciar-usuarios">
              Vaciar todos los usuarios
            </button>

            <div class="small-text" id="usuarios-msg">
              Solo uso interno. Este botón borra todos los registros de usuarios.
            </div>

            <div class="users-list" id="users-list">
              <div class="small-text">
                Aún no hay usuarios registrados.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
`;

// ========= LÓGICA DEL MENÚ LATERAL =========

const sidebar = document.getElementById('sidebar');
const btnMenu = document.getElementById('btn-menu');
const backdrop = document.getElementById('backdrop');
const menuItems = document.querySelectorAll('.menu-item');

function closeSidebarMobile() {
  sidebar.classList.remove('open');
  backdrop.classList.remove('visible');
}

function openSidebarMobile() {
  sidebar.classList.add('open');
  backdrop.classList.add('visible');
}

btnMenu?.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) {
    closeSidebarMobile();
  } else {
    openSidebarMobile();
  }
});

backdrop?.addEventListener('click', () => {
  closeSidebarMobile();
});

// ========= CAMBIO DE VISTAS =========

function showView(viewName) {
  const views = document.querySelectorAll('.view');
  views.forEach(v => v.classList.remove('active'));

  if (viewName === 'registro') {
    document.getElementById('view-registro').classList.add('active');
  } else if (viewName === 'usuarios') {
    document.getElementById('view-usuarios').classList.add('active');
    // Cuando entro a Usuarios, cargo desde el backend
    cargarUsuariosDesdeAPI();
  }
}

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    const targetView = item.getAttribute('data-view');

    menuItems.forEach(mi => mi.classList.remove('active'));
    item.classList.add('active');

    showView(targetView);
    closeSidebarMobile();
  });
});

// ========= REFERENCIAS A ELEMENTOS DEL FORM =========

const regNombre = document.getElementById('reg-nombre');
const regDni = document.getElementById('reg-dni');
const regTelefono = document.getElementById('reg-telefono');
const regTicket = document.getElementById('reg-ticket');
const regMsg = document.getElementById('reg-msg');
const btnRegistrar = document.getElementById('btn-registrar');
const usersList = document.getElementById('users-list');
const btnVaciarUsuarios = document.getElementById('btn-vaciar-usuarios');
const usuariosMsg = document.getElementById('usuarios-msg');

// ========= FUNCIONES PARA BACKEND =========

// Cargar usuarios desde la API (GET /api/users)
async function cargarUsuariosDesdeAPI() {
  try {
    const res = await fetch(`${API_URL}/api/users`);
    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      usersList.innerHTML = `
        <div class="small-text">Aún no hay usuarios registrados.</div>
      `;
      return;
    }

    const header = `
      <div class="users-list-header">
        <div>Nombre</div>
        <div>DNI</div>
        <div>Ticket</div>
      </div>
    `;

    const rows = data
      .map(u => {
        return `
          <div class="users-list-row">
            <div>${u.nombre}</div>
            <div>${u.dni || '-'}</div>
            <div>${u.ticket || '-'}</div>
          </div>
        `;
      })
      .join('');

    usersList.innerHTML = header + rows;
  } catch (error) {
    console.error(error);
    usersList.innerHTML = `
      <div class="small-text" style="color:red;">
        Error al cargar usuarios desde el servidor.
      </div>
    `;
  }
}

// Registrar usuario (POST /api/users)
btnRegistrar.addEventListener('click', async () => {
  const nombre = regNombre.value.trim();
  const dni = regDni.value.trim();
  const tel = regTelefono.value.trim();
  const ticket = regTicket.value.trim();

  if (!nombre || !ticket) {
    regMsg.textContent = 'Nombre y número de ticket son obligatorios.';
    regMsg.style.color = 'red';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre,
        dni,
        telefono: tel,
        ticket
      })
    });

    const data = await res.json();

    if (!res.ok) {
      regMsg.textContent = data.error || 'Error al registrar usuario.';
      regMsg.style.color = 'red';
      return;
    }

    // Limpiar campos
    regNombre.value = '';
    regDni.value = '';
    regTelefono.value = '';
    regTicket.value = '';

    regMsg.textContent = 'Registro guardado en la base de datos.';
    regMsg.style.color = '#008000';

    // Si quieres que al registrar se vea reflejado al entrar en Usuarios, no hace falta nada más:
    // al abrir la vista Usuarios se llama a cargarUsuariosDesdeAPI().
  } catch (error) {
    console.error(error);
    regMsg.textContent = 'Error de conexión con el servidor.';
    regMsg.style.color = 'red';
  }
});

// Vaciar todos los usuarios (DELETE /api/users)
btnVaciarUsuarios?.addEventListener('click', async () => {
  const confirmar = confirm(
    '⚠ Esta acción borrará TODOS los usuarios registrados. ¿Deseas continuar?'
  );
  if (!confirmar) return;

  try {
    const res = await fetch(`${API_URL}/api/users`, {
      method: 'DELETE'
    });

    const data = await res.json();

    if (!res.ok) {
      usuariosMsg.textContent = data.error || 'Error al vaciar usuarios.';
      usuariosMsg.style.color = 'red';
      return;
    }

    usuariosMsg.textContent =
      data.message || 'Usuarios eliminados correctamente.';
    usuariosMsg.style.color = '#008000';

    // Refrescar vista: mostrar lista vacía
    usersList.innerHTML = `
      <div class="small-text">Aún no hay usuarios registrados.</div>
    `;
  } catch (error) {
    console.error(error);
    usuariosMsg.textContent = 'Error de conexión con el servidor.';
    usuariosMsg.style.color = 'red';
  }
});
