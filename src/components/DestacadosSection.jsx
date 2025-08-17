import Carousel from "./Carousel";

import image1 from "../assets/horario_atencion.png";
import image2 from "../assets/Mes-Prevencion-Comunidad.webp";
import image3 from "../assets/encuesta_juvenil.jpg";
import image4 from "../assets/unidad_transito.png";
import image5 from "../assets/taller_acondicionamiento.jpg";

export const DestacadosSection = () => {
  const carouselImages = [
    { url: image1 },
    {
      url: image2,
      link: "https://www.senda.gob.cl/mas-comunidad-mas-prevencion/",
    },
    {
      url: image3,
      link: "https://docs.google.com/forms/d/e/1FAIpQLSem-W8ztdQSOhC0J9hR4Wy21X9ZTw9Ls4tCoLgsyeXXZnRqvA/viewform",
    },
    {
      url: image4,
      link: "https://www.google.com/maps?ll=-38.60001,-72.847371&z=13&t=m&hl=en-US&gl=US&mapclient=embed&q=Av.+Lastarria+127,+504+0000+5040053+Cautin,+Cholchol+Araucan%C3%ADa",
    },
    {
      url: image5,
      link: "https://sigi.ind.cl/actividades/116037",
    },
  ];

  return (
    <section className="p-4 lg:pt-28 bg-gray-100">
      <h2 className="text-3xl text-primary uppercase text-center font-semibold pb-4 max-w-5xl mx-auto">
        Destacados
      </h2>
      <div className="max-w-5xl mx-auto">
        <Carousel images={carouselImages} />
      </div>
    </section>
  );
};
