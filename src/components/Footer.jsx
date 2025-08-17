import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#242424] text-white pt-12 pb-6">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-8">
          {/* Logo y descripción */}
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-4">
              Municipalidad de Cholchol
            </h3>
            <p className="mb-4">
              Trabajando por el desarrollo y bienestar de nuestra comunidad.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-white hover:text-accent transition-colors"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="#"
                className="text-white hover:text-accent transition-colors"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="#"
                className="text-white hover:text-accent transition-colors"
              >
                <FaYoutube size={24} />
              </a>
            </div>
          </div>
          {/* Horario de atención */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Horario de Atención</h4>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span>Lunes a Jueves:</span>
                <span>08:30 - 14:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado y Domingo:</span>
                <span>Cerrado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>
              &copy; {currentYear} Municipalidad de Cholchol. Todos los derechos
              reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
