import Popup from "../Popup/Popup";
import successIcon from "../../images/success.svg";
import errorIcon from "../../images/error.svg";

const MESSAGES = {
  success: "¡Correcto! Ya estás registrado.",
  error: "Uy, algo salió mal. Por favor, inténtalo de nuevo.",
};

// status es "success" o "error"; decide el icono y el mensaje.
function InfoTooltip({ status, onClose }) {
  const icon = status === "success" ? successIcon : errorIcon;

  return (
    <Popup
      name="tooltip"
      onClose={onClose}
      containerClassName="popup__container_tooltip"
    >
      <img className="popup__tooltip-icon" src={icon} alt="" />
      <p className="popup__tooltip-message">{MESSAGES[status]}</p>
    </Popup>
  );
}

export default InfoTooltip;
