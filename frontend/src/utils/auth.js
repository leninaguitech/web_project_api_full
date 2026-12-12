import { BASE_URL } from "./constants";

// Todas las solicitudes de registro y autorización viven en este archivo.
const JSON_HEADERS = {
  "Content-Type": "application/json",
};

function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
}

// POST /signup -> el usuario creado (sin contraseña)
export function register(email, password) {
  return fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

// POST /signin -> { token }
export function authorize(email, password) {
  return fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

// GET /users/me -> el usuario del token ({ _id, name, about, avatar, email })
export function checkToken(token) {
  return fetch(`${BASE_URL}/users/me`, {
    method: "GET",
    headers: {
      ...JSON_HEADERS,
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
}
