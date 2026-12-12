import { BASE_URL } from "./constants";

// Todas las solicitudes llevan el token en el encabezado Authorization.
// El token se pasa como primer argumento (lo guarda App en su estado).
class Api {
  constructor({ baseUrl }) {
    this._baseUrl = baseUrl;
  }

  _checkResponse(res) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  }

  // Solo las solicitudes con cuerpo (PATCH/POST) necesitan Content-Type.
  _getHeaders(token, hasBody) {
    const headers = { Authorization: `Bearer ${token}` };

    if (hasBody) {
      headers["Content-Type"] = "application/json";
    }

    return headers;
  }

  getUserInfo(token) {
    return fetch(`${this._baseUrl}/users/me`, {
      headers: this._getHeaders(token, false),
    }).then(this._checkResponse);
  }

  getCardList(token) {
    return fetch(`${this._baseUrl}/cards`, {
      headers: this._getHeaders(token, false),
    }).then(this._checkResponse);
  }

  setUserInfo(token, { name, about }) {
    return fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._getHeaders(token, true),
      body: JSON.stringify({ name, about }),
    }).then(this._checkResponse);
  }

  setUserAvatar(token, avatar) {
    return fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._getHeaders(token, true),
      body: JSON.stringify({ avatar }),
    }).then(this._checkResponse);
  }

  addCard(token, { name, link }) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._getHeaders(token, true),
      body: JSON.stringify({ name, link }),
    }).then(this._checkResponse);
  }

  deleteCard(token, cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._getHeaders(token, false),
    }).then(this._checkResponse);
  }

  changeLikeCardStatus(token, cardId, isLiked) {
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: isLiked ? "PUT" : "DELETE",
      headers: this._getHeaders(token, false),
    }).then(this._checkResponse);
  }
}

// Solo se exporta la instancia ya configurada, no la clase.
const api = new Api({ baseUrl: BASE_URL });

export default api;
