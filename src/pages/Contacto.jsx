import { NavbarComponent } from "../components/Navbar";
import { Input, Textarea, Button } from "@heroui/react";
import { useState, useMemo, useRef } from "react";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";

const ContactoLayout = () => {
  const [error, setError] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [characterCount, setCharacterCount] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    email: false,
    message: false,
  });
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  // Validation functions
  const validateField = (name, value) => {
    switch (name) {
      case "firstName":
      case "lastName":
        if (!value.trim()) return "Este campo es requerido";
        if (value !== value.trim())
          return "No se permiten espacios al inicio o final";
        if (/\s{2,}/.test(value))
          return "No se permiten múltiples espacios seguidos";
        if (value.length < 2) return "Demasiado corto (mínimo 2 caracteres)";
        return "";

      case "email":
        if (!value.trim()) return "El correo es requerido";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Ingresa un correo válido";
        return "";

      case "message":
        if (!value.trim()) return "El mensaje es requerido";
        if (value.trim().length < 10)
          return "El mensaje es demasiado corto (mínimo 10 caracteres)";
        return "";

      default:
        return "";
    }
  };

  // Handle field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle blur events
  const handleBlur = (field) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Marcar todos los campos como tocados
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      message: true,
    });

    // Verificar si el formulario es válido
    const isValid = Object.keys(formData).every(
      (field) => validateField(field, formData[field]) === ""
    );

    if (!isValid) {
      // Encontrar el primer campo con error
      const firstInvalidField = Object.keys(formData).find(
        (field) => validateField(field, formData[field]) !== ""
      );

      // Mover el foco al primer campo con error
      if (firstInvalidField) {
        const refs = {
          firstName: firstNameRef,
          lastName: lastNameRef,
          email: emailRef,
          message: messageRef,
        };

        console.log(firstInvalidField, refs);

        // if (refs[firstInvalidField]?.current) {
        refs[firstInvalidField].current.focus();
        // }
      }
      return;
    }

    setIsSubmitted(true);

    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
      });
      setTouched({
        firstName: false,
        lastName: false,
        email: false,
        message: false,
      });
    }, 5000);
  };

  return (
    <div className="py-4 container max-w-5xl mx-auto">
      <h1 className="text-3xl text-white mb-4 text-center">Contacto</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {/* Información de contacto */}
        <div className="text-white rounded-lg p-6 space-y-6">
          <h2 className="text-2xl font-semibold mb-6">
            Información de contacto
          </h2>
          <div className="flex items-start">
            <FaMapMarkerAlt className="mt-1 mr-3 flex-shrink-0" />
            <span>
              <strong>Dirección:</strong> José Joaquín Pérez #449, Cholchol,
              Región de La Araucanía
            </span>
          </div>
          <div className="flex items-start">
            <FaPhone className="mt-1 mr-3 flex-shrink-0" />
            <span>
              <strong>Teléfono:</strong> +45 273 4200
            </span>
          </div>
          <div className="flex items-start">
            <FaEnvelope className="mt-1 mr-3 flex-shrink-0" />
            <Link to="mailto:contacto@municholchol.cl">
              contacto@municholchol.cl
            </Link>
          </div>
          <div className="flex items-start">
            <FaClock className="mt-1 mr-3 flex-shrink-0" />
            <span>
              <strong>Horario de atención:</strong> Lunes a Viernes, 09:00 -
              14:00
            </span>
          </div>
        </div>

        {/* Formulario de contacto */}
        <div className="bg-white shadow-md rounded-lg p-6 ">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Envíanos un mensaje
          </h2>
          {isSubmitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-8 rounded-lg text-center">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-xl font-semibold mb-2">
                ¡Mensaje enviado con éxito!
              </h3>
              <p className="text-gray-600">
                Gracias por contactarte con nosotros. Te responderemos a la
                brevedad.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                ref={firstNameRef}
                name="firstName"
                label="Nombre"
                size={"md"}
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                onBlur={() => handleBlur("firstName")}
                errorMessage={
                  touched.firstName
                    ? validateField("firstName", formData.firstName)
                    : ""
                }
                isInvalid={
                  touched.firstName &&
                  validateField("firstName", formData.firstName) !== ""
                }
                color={
                  touched.firstName &&
                  !validateField("firstName", formData.firstName)
                    ? "success"
                    : "default"
                }
              />

              <Input
                ref={lastNameRef}
                name="lastName"
                label="Apellido"
                size={"md"}
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                onBlur={() => handleBlur("lastName")}
                errorMessage={
                  touched.lastName
                    ? validateField("lastName", formData.lastName)
                    : ""
                }
                isInvalid={
                  touched.lastName &&
                  validateField("lastName", formData.lastName) !== ""
                }
                color={
                  touched.lastName &&
                  !validateField("lastName", formData.lastName)
                    ? "success"
                    : "default"
                }
              />

              <Input
                ref={emailRef}
                name="email"
                label="Correo"
                size={"md"}
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                errorMessage={
                  touched.email ? validateField("email", formData.email) : ""
                }
                isInvalid={
                  touched.email && validateField("email", formData.email) !== ""
                }
                color={
                  touched.email && !validateField("email", formData.email)
                    ? "success"
                    : "default"
                }
              />

              <div className="relative">
                <Textarea
                  ref={messageRef}
                  name="message"
                  label="Mensaje"
                  errorMessage="Ingresa un mensaje correcto"
                  classNames={{
                    input: "max-w-full",
                  }}
                  minRows={5}
                  value={formData.message}
                  onChange={(e) => {
                    setCharacterCount(e.target.value.length);
                    handleChange(e);
                  }}
                  onBlur={() => handleBlur("message")}
                  isInvalid={
                    touched.message &&
                    validateField("message", formData.message) !== ""
                  }
                  color={
                    touched.message &&
                    !validateField("message", formData.message)
                      ? "success"
                      : "default"
                  }
                />
                <div
                  className={`absolute right-2 text-right text-xs text-gray-500 mt-1 ${
                    touched.message &&
                    validateField("message", formData.message) !== ""
                      ? "bottom-7"
                      : "bottom-1"
                  }`}
                >
                  {characterCount}/500 caracteres
                </div>
              </div>

              <Button
                type="submit"
                color="secondary"
                size="lg"
                className="font-semibold"
              >
                Enviar
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const Contacto = () => {
  return (
    <>
      <NavbarComponent />
      <main className="min-h-screen pt-16 bg-primary">
        <div className="container p-4 md:pt-28 mx-auto max-w-5xl">
          <ContactoLayout />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Contacto;
