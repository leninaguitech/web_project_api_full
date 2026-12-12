import { useEffect, useState } from "react";
import { Redirect, Route, Switch, useHistory } from "react-router-dom";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Login/Login";
import Register from "./Register/Register";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import InfoTooltip from "./InfoTooltip/InfoTooltip";
import api from "../utils/api";
import { authorize, checkToken, register } from "../utils/auth";
import { getToken, removeToken, saveToken } from "../utils/token";
import CurrentUserContext from "../contexts/CurrentUserContext";

function App() {
  const history = useHistory();

  const [currentUser, setCurrentUser] = useState({});
  const [cards, setCards] = useState([]);

  // Nombre del popup de formulario abierto: "editProfile", "addCard",
  // "editAvatar" o null cuando no hay ninguno abierto.
  const [openPopup, setOpenPopup] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [cardToRemove, setCardToRemove] = useState(null);

  // Correo del usuario autorizado (se muestra en el encabezado).
  const [email, setEmail] = useState("");

  // JWT del usuario. Empieza con el que haya guardado localStorage ("" si no hay).
  const [token, setToken] = useState(getToken() || "");

  // Estado del JWT: "checking" (revisando), "valid" o "invalid".
  const [tokenStatus, setTokenStatus] = useState("checking");

  // Resultado que muestra InfoTooltip: "success", "error" o null (cerrado).
  const [tooltipStatus, setTooltipStatus] = useState(null);

  const loggedIn = tokenStatus === "valid";

  // Cada vez que cambia el token (al abrir el sitio o al iniciar sesión) se le
  // pregunta al servidor si sigue siendo válido y quién es el usuario.
  useEffect(() => {
    if (!token) {
      setTokenStatus("invalid");
      return;
    }

    checkToken(token)
      .then((userData) => {
        setCurrentUser(userData);
        setEmail(userData.email);
        setTokenStatus("valid");

        // Quien ya tiene sesión no necesita ver el login ni el registro.
        const { pathname } = history.location;
        if (pathname === "/signin" || pathname === "/signup") {
          history.replace("/");
        }
      })
      .catch((error) => {
        console.error(error);
        removeToken();
        setToken("");
        setTokenStatus("invalid");
      });
  }, [token, history]);

  // Las tarjetas se piden cuando hay una sesión válida.
  useEffect(() => {
    if (tokenStatus !== "valid") {
      return;
    }

    api
      .getCardList(token)
      .then((cardList) => setCards(cardList))
      .catch((error) => console.error(error));
  }, [tokenStatus, token]);

  function handleRegister({ email: newEmail, password }) {
    register(newEmail, password)
      .then(() => setTooltipStatus("success"))
      .catch((error) => {
        console.error(error);
        setTooltipStatus("error");
      });
  }

  function handleLogin({ email: userEmail, password }) {
    authorize(userEmail, password)
      .then((response) => {
        // Se guarda el token; el efecto de arriba lo valida y entra a "/".
        saveToken(response.token);
        setTokenStatus("checking");
        setToken(response.token);
      })
      .catch((error) => {
        console.error(error);
        setTooltipStatus("error");
      });
  }

  function handleSignOut() {
    removeToken();
    setToken("");
    setEmail("");
    setCurrentUser({});
    setCards([]);
    setTokenStatus("invalid");
    history.push("/signin");
  }

  // Tras un registro exitoso, al cerrar el aviso se lleva al usuario a /signin.
  function handleCloseTooltip() {
    if (tooltipStatus === "success") {
      history.push("/signin");
    }
    setTooltipStatus(null);
  }

  function handleOpenPopup(popupName) {
    setOpenPopup(popupName);
  }

  function handleClosePopup() {
    setOpenPopup(null);
    setSelectedCard(null);
    setCardToRemove(null);
  }

  function handleCardClick(card) {
    setSelectedCard(card);
  }

  function handleCardDeleteClick(card) {
    setCardToRemove(card);
  }

  function handleUpdateUser(userData) {
    api
      .setUserInfo(token, userData)
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleUpdateAvatar({ avatar }) {
    api
      .setUserAvatar(token, avatar)
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleCardLike(card) {
    // La API entrega likes como lista de ids: mi like está si mi id aparece.
    const likeStatus = card.likes.includes(currentUser._id);

    api
      .changeLikeCardStatus(token, card._id, !likeStatus)
      .then((updatedCard) => {
        setCards((state) =>
          state.map((currentCard) =>
            currentCard._id === card._id ? updatedCard : currentCard,
          ),
        );
      })
      .catch((error) => console.error(error));
  }

  function handleCardDelete(card) {
    api
      .deleteCard(token, card._id)
      .then(() => {
        setCards((state) =>
          state.filter((currentCard) => currentCard._id !== card._id),
        );
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleAddPlaceSubmit(cardData) {
    api
      .addCard(token, cardData)
      .then((newCard) => {
        setCards((state) => [newCard, ...state]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  return (
    <CurrentUserContext.Provider
      value={{ currentUser, handleUpdateUser, handleUpdateAvatar }}
    >
      <div className="page">
        <Header email={email} loggedIn={loggedIn} onSignOut={handleSignOut} />

        {/* Mientras se revisa el JWT no se muestra ninguna ruta, así un
            usuario con sesión no ve un parpadeo del login. */}
        {tokenStatus !== "checking" && (
          <Switch>
            <Route path="/signup">
              <Register onRegister={handleRegister} />
            </Route>
            <Route path="/signin">
              <Login onLogin={handleLogin} />
            </Route>
            <ProtectedRoute exact path="/" loggedIn={loggedIn}>
              <Main
                cards={cards}
                openPopup={openPopup}
                selectedCard={selectedCard}
                cardToRemove={cardToRemove}
                onOpenPopup={handleOpenPopup}
                onClosePopup={handleClosePopup}
                onCardClick={handleCardClick}
                onCardLike={handleCardLike}
                onCardDeleteClick={handleCardDeleteClick}
                onCardDelete={handleCardDelete}
                onAddPlaceSubmit={handleAddPlaceSubmit}
              />
            </ProtectedRoute>
            <Route path="*">
              <Redirect to={loggedIn ? "/" : "/signin"} />
            </Route>
          </Switch>
        )}

        <Footer />

        {tooltipStatus && (
          <InfoTooltip status={tooltipStatus} onClose={handleCloseTooltip} />
        )}
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
