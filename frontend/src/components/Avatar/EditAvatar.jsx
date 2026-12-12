import { useContext, useRef } from "react";
import Popup from "../Popup/Popup";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import useFormValidation from "../../hooks/useFormValidation";

function EditAvatar({ onClose }) {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);

  // En vez de un componente gestionado, leemos el valor directo del DOM.
  const avatarInputRef = useRef(null);

  // El hook solo vigila errores y validez; el valor se sigue leyendo con la ref.
  const { formRef, errors, isValid, handleChange } = useFormValidation({
    avatar: "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    handleUpdateAvatar({ avatar: avatarInputRef.current.value });
  }

  return (
    <Popup name="avatar" title="Actualizar foto de perfil" onClose={onClose}>
      <form
        className="popup__form popup__form_avatar"
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          type="url"
          id="avatar-input"
          name="avatar"
          placeholder="Link de la nueva foto"
          className={`popup__input ${errors.avatar ? "popup__input_type_error" : ""}`}
          pattern="https?://.+"
          title="El enlace debe empezar con http:// o https://."
          ref={avatarInputRef}
          onChange={handleChange}
          required
        />
        <span className="avatar-input-error popup__error">{errors.avatar}</span>
        <button
          type="submit"
          className={`popup__submit ${isValid ? "" : "popup__submit_disabled"}`}
          disabled={!isValid}
        >
          Guardar
        </button>
      </form>
    </Popup>
  );
}

export default EditAvatar;
