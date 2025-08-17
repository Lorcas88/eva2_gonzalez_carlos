import { Card, CardBody, Link } from "@heroui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCarRear,
  faFilePen,
  faTv,
  faFileContract,
  faWineBottle,
  faSquarePollHorizontal,
} from "@fortawesome/free-solid-svg-icons";

const items = [
  {
    label: "Permiso de Circulación",
    href: "https://portalweb.insico.cl/Cholchol/Permisos",
    icon: faCarRear,
    className: "text-[13cqw]/6",
  },
  {
    label: "Concursos Abiertos",
    href: "https://drive.google.com/file/d/1NEEAZ_T_WdTQlczh8NvInEhCHJyocs6j/view?usp=drive_link",
    icon: faFilePen,
    className: "text-[13cqw]/6",
  },
  {
    label: "Concejos Municipales",
    href: "https://www.youtube.com/@MunicipalidaddeCholcholOficial/streams",
    icon: faTv,
    className: "text-[13cqw]/6",
  },
  {
    label: "Reporte Ley 21.015",
    href: "https://drive.google.com/file/d/1NeBv7SBU8gVhH1tM7bzE0j3O9qCDc1-n/view",
    icon: faFileContract,
    className: "text-[13cqw]/6",
  },
  {
    label: "Renovación Patentes Alcoholes",
    href: "/renovacion-patentes-alcoholes-2025",
    icon: faWineBottle,
    className: "text-[11cqw]/6",
  },
  {
    label: "Encuestas",
    href: "/encuestas",
    icon: faSquarePollHorizontal,
    className: "text-[13cqw]/6",
  },
];

export const HeroSection = () => {
  return (
    <section id="hero-section" className="mt-[64px] md:mt-social lg:mt-navbar">
      <div className="hero-background relative">
        <div className="text-center text-white opacity-60 w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <h1 className="text-5xl uppercase">Bienvenidos a Cholchol</h1>
          <h2 className="md:block hidden text-3xl mt-4">
            Trabajando juntos por el bienestar de nuestra comunidad
          </h2>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-5xl p-6 bg-primary lg:w-full lg:absolute lg:bottom-0 lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:bg-transparent grid grid-cols-[repeat(auto-fit,_minmax(130px,1fr))] sm:grid-cols-[repeat(auto-fit,_minmax(140px,1fr))] gap-4 justify-center">
        {items.map((item, index) => (
          <Card
            key={index}
            as={Link}
            href={item.href}
            target="_blank"
            className={`text-primary max-w-[200px] aspect-square @container ${
              ["bg-accent", "bg-secondary", "bg-tertiary"][index % 3]
            }`}
          >
            <CardBody>
              <FontAwesomeIcon icon={item.icon} className="text-[20cqw] mb-2" />
              <div className={`uppercase font-bold ${item.className}`}>
                {item.label}
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </section>
  );
};
