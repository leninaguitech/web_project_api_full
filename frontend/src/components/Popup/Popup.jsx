import closeIcon from "../../images/close.png";

// Estructura común de todas las ventanas emergentes: botón de cierre,
// título opcional y contenido interno (children).
function Popup({
  name,
  title,
  onClose,
  containerClassName = "",
  titleClassName = "",
  children,
}) {
  return (
    <section className={`popup popup_type_${name}`}>
      <div className={`popup__container ${containerClassName}`}>
        <button
          type="button"
          className="popup__close"
          onClick={onClose}
          aria-label="Cerrar ventana"
        >
          <img src={closeIcon} alt="Cerrar ventana" />
        </button>
        {title && <h2 className={`popup__title ${titleClassName}`}>{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export default Popup;
