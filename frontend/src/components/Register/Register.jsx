import { Link } from "react-router-dom";
import useFormValidation from "../../hooks/useFormValidation";

function Register({ onRegister }) {
  const { formRef, values, errors, isValid, handleChange } = useFormValidation({
    email: "",
    password: "",
  });

  // Este componente solo envía los datos; la solicitud a la API la hace App.
  // Si el formulario no es válido, no se envía nada.
  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    onRegister({ email: values.email, password: values.password });
  }

  return (
    <section className="auth">
      <h2 className="auth__title">Regístrate</h2>
      <form
        className="auth__form"
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          className={`auth__input ${errors.email ? "auth__input_type_error" : ""}`}
          pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
          title="Escribe un correo válido, por ejemplo nombre@correo.com."
          value={values.email}
          onChange={handleChange}
          required
        />
        <span className="auth__error">{errors.email}</span>
        <input
          type="password"
          name="password"
          placeholder="Contraseña (mínimo 8 caracteres)"
          className={`auth__input ${errors.password ? "auth__input_type_error" : ""}`}
          minLength="8"
          maxLength="50"
          value={values.password}
          onChange={handleChange}
          required
        />
        <span className="auth__error">{errors.password}</span>
        <button
          type="submit"
          className={`auth__submit ${isValid ? "" : "auth__submit_disabled"}`}
          disabled={!isValid}
        >
          Regístrate
        </button>
      </form>
      <p className="auth__hint">
        ¿Ya eres miembro?{" "}
        <Link to="/signin" className="auth__link">
          Inicia sesión aquí
        </Link>
      </p>
    </section>
  );
}

export default Register;
