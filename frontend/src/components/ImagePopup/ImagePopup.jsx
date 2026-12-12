import Popup from "../Popup/Popup";

// Esta ventana no tiene título: Popup omite el <h2> cuando no recibe title.
function ImagePopup({ card, onClose }) {
  return (
    <Popup
      name="image"
      onClose={onClose}
      containerClassName="popup__container_image"
    >
      <img className="popup__zoom-image" src={card.link} alt={card.name} />
      <p className="popup__zoom-caption">{card.name}</p>
    </Popup>
  );
}

export default ImagePopup;
