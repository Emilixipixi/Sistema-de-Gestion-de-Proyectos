const BASE_URL = "http://localhost:8080/api";

function buildHeaders(withAuth = true) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (withAuth) {
    const token = localStorage.getItem("token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
}

export async function login(username, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: buildHeaders(false),
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Credenciales inválidas");
  }

  const data = await response.json();
  return data;
}

export async function logout() {
  const token = localStorage.getItem("token");
  if (!token) return;

  await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
    headers: buildHeaders(true),
  });
}

export async function getProyectos() {
  const response = await fetch(`${BASE_URL}/proyectos`, {
    method: "GET",
    headers: buildHeaders(true),
  });

  if (response.status === 403) {
    const err = new Error("No autorizado");
    err.status = 403;
    throw err;
  }

  if (!response.ok) {
    throw new Error("Error al obtener proyectos");
  }

  return response.json();
}

export async function crearProyecto(proyecto) {
  const response = await fetch(`${BASE_URL}/proyectos`, {
    method: "POST",
    headers: buildHeaders(true),
    body: JSON.stringify(proyecto),
  });

  if (response.status === 403) {
    const err = new Error("No autorizado (403)");
    err.status = 403;
    throw err;
  }

  if (!response.ok) {
    throw new Error("Error al crear el proyecto");
  }

  return response.json();
}

export async function crearTarea(tarea) {
  const response = await fetch(`${BASE_URL}/tareas`, {
    method: "POST",
    headers: buildHeaders(true),
    body: JSON.stringify(tarea),
  });

  if (response.status === 403) {
    const err = new Error("No autorizado (403)");
    err.status = 403;
    throw err;
  }

  if (response.status === 400) {
    const errBody = await response.json();
    const err = new Error(errBody.error || "Prioridad no válida");
    err.status = 400;
    throw err;
  }

  if (!response.ok) {
    throw new Error("Error al crear la tarea");
  }

  return response.json();
}

export async function getResumenPublico() {
  const response = await fetch(`${BASE_URL}/proyectos/publico/resumen`, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Error al obtener el resumen público");
  }

  return response.json();
}