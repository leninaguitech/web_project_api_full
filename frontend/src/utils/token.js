// Clave con la que se guarda el JWT en el almacenamiento local del navegador.
const TOKEN_KEY = "jwt";

// localStorage puede fallar (modo privado, datos bloqueados), por eso try/catch.
export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function saveToken(token) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Si no se puede guardar, la sesión dura solo mientras la página siga abierta.
  }
}

export function removeToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Nada que borrar si el almacenamiento no está disponible.
  }
}
