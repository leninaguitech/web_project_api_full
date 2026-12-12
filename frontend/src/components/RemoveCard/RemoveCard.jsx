import Popup from "../Popup/Popup";

function RemoveCard({ card, onClose, onConfirmRemove }) {
  function handleConfirmClick() {
    onConfirmRemove(card);
  }

  return (
    <Popup
      name="delete"
      title="¿Estás seguro?"
      onClose={onClose}
      containerClassName="popup__container_confirm"
      titleClassName="popup__title_confirm"
    >
      <button
        type="button"
        className="popup__confirm-button"
        onClick={handleConfirmClick}
      >
        Sí
      </button>
    </Popup>
  );
}

export default RemoveCard;
