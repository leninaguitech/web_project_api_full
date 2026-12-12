import { Link } from "react-router-dom";
import useFormValidation from "../../hooks/useFormValidation";

function Login({ onLogin }) {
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

    onLogin({ email: values.email, password: values.password });
  }

  return (
    <section className="auth">
      <h2 className="auth__title">Inicia sesión</h2>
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
          placeholder="Contraseña"
          className={`auth__input ${errors.password ? "auth__input_type_error" : ""}`}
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
          Inicia sesión
        </button>
      </form>
      <p className="auth__hint">
        ¿Aún no eres miembro?{" "}
        <Link to="/signup" className="auth__link">
          Regístrate aquí
        </Link>
      </p>
    </section>
  );
}

export default Login;
