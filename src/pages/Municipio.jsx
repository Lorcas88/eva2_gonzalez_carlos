import { Routes, Route, Outlet, useLocation, Link } from "react-router-dom";
import { NavbarComponent } from "../components/Navbar";
import Alcalde from "../components/municipio/Alcalde";
import ConcejoMunicipal from "../components/municipio/ConcejoMunicipal";
import Directorio from "../components/municipio/Directorio";
import Ordenanzas from "../components/municipio/Ordenanzas";
import Reglamentos from "../components/municipio/Reglamentos";
import Historia from "../components/municipio/Historia";

const Layout = () => {
  return (
    <>
      <NavbarComponent />
      <main className="min-h-screen pt-16 bg-primary">
        <div className="container p-4 md:pt-28 mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </>
  );
};

// Main component that sets up the routes
const Municipio = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="alcalde" element={<Alcalde />} />
        <Route path="concejo-municipal" element={<ConcejoMunicipal />} />
        <Route path="directorio" element={<Directorio />} />
        <Route path="ordenanzas" element={<Ordenanzas />} />
        <Route path="reglamentos" element={<Reglamentos />} />
        <Route path="historia" element={<Historia />} />
      </Route>
    </Routes>
  );
};

export default Municipio;
