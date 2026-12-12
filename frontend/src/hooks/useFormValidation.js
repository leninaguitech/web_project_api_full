import { useEffect, useRef, useState } from "react";

// Convierte el estado de validez de un campo en un mensaje claro en español.
// El navegador sabe QUÉ está mal (validity); aquí decidimos QUÉ DECIR.
export function getErrorMessage(input) {
  const { validity } = input;

  if (validity.valid) {
    return "";
  }

  if (validity.valueMissing) {
    return "Este campo es obligatorio.";
  }

  if (validity.tooShort) {
    return `Escribe al menos ${input.minLength} caracteres (ahora tienes ${input.value.length}).`;
  }

  if (validity.tooLong) {
    return `Escribe máximo ${input.maxLength} caracteres.`;
  }

  if (validity.typeMismatch) {
    if (input.type === "email") {
      return "Escribe un correo válido, por ejemplo nombre@correo.com.";
    }
    if (input.type === "url") {
      return "Escribe un enlace válido que empiece con http:// o https://.";
    }
  }

  if (validity.patternMismatch && input.title) {
    return input.title;
  }

  return "El valor de este campo no es válido.";
}

// Hook para validar un formulario.
// - values: lo que el usuario ha escrito, por nombre de campo.
// - errors: el mensaje de error de cada campo (texto vacío si está bien).
// - isValid: true solo si TODOS los campos cumplen las reglas del formulario.
// - formRef: se pone en el <form ref={formRef}> para poder preguntarle al
//   navegador si el formulario completo es válido.
function useFormValidation(initialValues = {}) {
  const formRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  // Al abrir el formulario: ¿ya es válido con los valores iniciales?
  // (por ejemplo, editar perfil arranca con los datos actuales del usuario).
  useEffect(() => {
    setIsValid(formRef.current ? formRef.current.checkValidity() : false);
  }, []);

  function handleChange(event) {
    const input = event.target;

    setValues((state) => ({ ...state, [input.name]: input.value }));
    setErrors((state) => ({ ...state, [input.name]: getErrorMessage(input) }));
    setIsValid(input.form.checkValidity());
  }

  return { formRef, values, errors, isValid, handleChange };
}

export default useFormValidation;
