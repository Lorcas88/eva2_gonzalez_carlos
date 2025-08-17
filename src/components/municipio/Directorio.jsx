import { useLocation } from "react-router-dom";

const Directorio = () => {
  const location = useLocation();
  return (
    <div className="text-white">
      <h1 className="text-3xl mb-4 @container text-center uppercase">
        Directorio
      </h1>
      <div className="">
        <div className="space-y-6 max-w-xl mx-auto">
          <div className="bg-white/10 rounded-2xl shadow-md p-6">
            <p className="text-lg font-semibold">ALCALDIA MUNICIPAL</p>
            <p className="text-white">Alcalde: Alvaro Labraña Opazo</p>
          </div>

          <div className="bg-white/10 rounded-2xl shadow-md p-6">
            <p className="text-lg font-semibold">ADMINISTRACIÓN MUNICIPAL</p>
            <p className="text-white">Directora: Marisa Sandoval Seguel</p>
          </div>

          <div className="bg-white/10 rounded-2xl shadow-md p-6">
            <p className="text-lg font-semibold">
              SECRETARIA MUNICIPAL DE PLANIFICACIÓN
            </p>
            <p className="text-white">
              Directora: Alejandra Bustamante Sandoval
            </p>
          </div>

          <div className="bg-white/10 rounded-2xl shadow-md p-6">
            <p className="text-lg font-semibold">
              DIRECCIÓN DE ADMINISTRACIÓN Y FINANZAS
            </p>
            <p className="text-white">Director: Sergio Antilef Antilef</p>
          </div>

          <div className="bg-white/10 rounded-2xl shadow-md p-6">
            <p className="text-lg font-semibold">SECRETARIA MUNICIPAL</p>
            <p className="text-white">Directora: Abdy Troncoso Cordova</p>
          </div>

          <div className="bg-white/10 rounded-2xl shadow-md p-6">
            <p className="text-lg font-semibold">
              DIRECCIÓN DE CONTROL INTERNO
            </p>
            <p className="text-white">Director: Juan Carlos Gangas Berrios</p>
          </div>

          <div className="bg-white/10 rounded-2xl shadow-md p-6">
            <p className="text-lg font-semibold">
              DIRECCIÓN DE DESARROLLO COMUNITARIO
            </p>
            <p className="text-white">
              Directora: Loreto Sepulveda Valdebenito
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Directorio;
