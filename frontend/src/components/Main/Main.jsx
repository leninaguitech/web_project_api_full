import { useContext } from "react";
import editIcon from "../../images/edit.png";
import addIcon from "../../images/add.png";
import Card from "../Card/Card";
import EditProfile from "../EditProfile/EditProfile";
import EditAvatar from "../Avatar/EditAvatar";
import NewCard from "../NewCard/NewCard";
import ImagePopup from "../ImagePopup/ImagePopup";
import RemoveCard from "../RemoveCard/RemoveCard";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function Main({
  cards,
  openPopup,
  selectedCard,
  cardToRemove,
  onOpenPopup,
  onClosePopup,
  onCardClick,
  onCardLike,
  onCardDeleteClick,
  onCardDelete,
  onAddPlaceSubmit,
}) {
  const { currentUser } = useContext(CurrentUserContext);

  return (
    <main className="content">
      <section className="profile">
        <div className="profile__avatar-wrapper">
          <img
            src={currentUser.avatar}
            alt="Foto de perfil del usuario"
            className="profile__avatar"
          />
          <button
            type="button"
            className="profile__avatar-edit-button"
            aria-label="Cambiar foto de perfil"
            onClick={() => onOpenPopup("editAvatar")}
          >
            <img
              src={editIcon}
              alt=""
              className="profile__avatar-edit-icon"
            />
          </button>
        </div>
        <div className="profile__container">
          <h2 className="profile__name">{currentUser.name}</h2>
          <h3 className="profile__profession">{currentUser.about}</h3>
        </div>
        <button
          type="button"
          className="profile__edit-button"
          onClick={() => onOpenPopup("editProfile")}
        >
          <img
            src={editIcon}
            alt="Botón para editar el perfil"
            className="profile__edit-image"
          />
        </button>
        <button
          type="button"
          className="profile__add-button"
          onClick={() => onOpenPopup("addCard")}
        >
          <img
            src={addIcon}
            alt="Botón para agregar tarjeta"
            className="profile__add-image"
          />
        </button>
      </section>

      <section className="cards">
        <div className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              onCardClick={onCardClick}
              onCardLike={onCardLike}
              onCardDeleteClick={onCardDeleteClick}
            />
          ))}
        </div>
      </section>

      {openPopup === "editProfile" && <EditProfile onClose={onClosePopup} />}

      {openPopup === "addCard" && (
        <NewCard onClose={onClosePopup} onAddPlaceSubmit={onAddPlaceSubmit} />
      )}

      {openPopup === "editAvatar" && <EditAvatar onClose={onClosePopup} />}

      {selectedCard && (
        <ImagePopup card={selectedCard} onClose={onClosePopup} />
      )}

      {cardToRemove && (
        <RemoveCard
          card={cardToRemove}
          onClose={onClosePopup}
          onConfirmRemove={onCardDelete}
        />
      )}
    </main>
  );
}

export default Main;
