import Popup from "../Popup/Popup";
import useFormValidation from "../../hooks/useFormValidation";

function NewCard({ onClose, onAddPlaceSubmit }) {
  const { formRef, values, errors, isValid, handleChange } = useFormValidation({
    title: "",
    url: "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    onAddPlaceSubmit({ name: values.title, link: values.url });
  }

  return (
    <Popup name="add" title="Nueva Ubicación" onClose={onClose}>
      <form
        className="popup__form popup__form_add"
        name="card-form"
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          id="title-input"
          name="title"
          placeholder="Título"
          className={`popup__input ${errors.title ? "popup__input_type_error" : ""}`}
          minLength="2"
          maxLength="30"
          value={values.title}
          onChange={handleChange}
          required
        />
        <span className="title-input-error popup__error">{errors.title}</span>
        <input
          type="url"
          id="url-input"
          name="url"
          placeholder="Link de imagen"
          className={`popup__input ${errors.url ? "popup__input_type_error" : ""}`}
          pattern="https?://.+"
          title="El enlace debe empezar con http:// o https://."
          value={values.url}
          onChange={handleChange}
          required
        />
        <span className="url-input-error popup__error">{errors.url}</span>
        <button
          type="submit"
          className={`popup__submit ${isValid ? "" : "popup__submit_disabled"}`}
          disabled={!isValid}
        >
          Crear
        </button>
      </form>
    </Popup>
  );
}

export default NewCard;
