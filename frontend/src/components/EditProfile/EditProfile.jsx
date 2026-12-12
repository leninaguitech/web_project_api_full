import { useContext } from "react";
import Popup from "../Popup/Popup";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import useFormValidation from "../../hooks/useFormValidation";

function EditProfile({ onClose }) {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);

  // El formulario arranca con los datos actuales del usuario.
  const { formRef, values, errors, isValid, handleChange } = useFormValidation({
    name: currentUser.name ?? "",
    about: currentUser.about ?? "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    handleUpdateUser({ name: values.name, about: values.about });
  }

  return (
    <Popup name="edit" title="Editar perfil" onClose={onClose}>
      <form
        className="popup__form"
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          className={`popup__input ${errors.name ? "popup__input_type_error" : ""}`}
          id="popup-name"
          minLength="2"
          maxLength="30"
          value={values.name}
          onChange={handleChange}
          required
        />
        <span className="popup-name-error popup__error">{errors.name}</span>
        <input
          type="text"
          name="about"
          placeholder="Acerca de mí"
          className={`popup__input ${errors.about ? "popup__input_type_error" : ""}`}
          id="popup-about"
          minLength="2"
          maxLength="30"
          value={values.about}
          onChange={handleChange}
          required
        />
        <span className="popup-about-error popup__error">{errors.about}</span>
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

export default EditProfile;
