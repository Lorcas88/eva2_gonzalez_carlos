import { useState, useRef, useEffect } from "react";
import logo from "../assets/logo.svg";
import logoFigure from "../assets/logo-figure.svg";
import logoText from "../assets/logo-text.svg";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  NavbarItem,
  Link,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import SocialMediaBar from "./SocialMediaBar";

const transparencyLinks = [
  {
    label: "Solicitar Información",
    subLabel: "Ley de transparencia",
    href: "https://www.portaltransparencia.cl/PortalPdT/ingreso-sai-v2?idOrg=498",
    className: "border-r border-white pr-4",
  },
  {
    label: "Transparencia Activa",
    subLabel: "Ley de transparencia",
    href: "https://www.portaltransparencia.cl/PortalPdT/directorio-de-organismos-regulados/?org=MU045",
    className: "border-r border-white pr-4",
  },
  {
    label: "Plataforma",
    subLabel: "Ley del Lobby",
    href: "https://www.lobby.cl/solicitud/audiencia/1515?institution_id=237",
    className: "",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/Municipalidad-de-Cholchol-100065025870874",
    icon: faFacebookF,
    className: "hover:bg-[#1877F2]",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/municipalidaddecholchol/",
    icon: faInstagram,
    className:
      "hover:bg-[linear-gradient(45deg,_#f58529,_#dd2a7b,_#8134af,_#515bd4)]",
  },
  {
    name: "Youtube",
    href: "https://www.youtube.com/@MunicipalidaddeCholcholOficial",
    icon: faYoutube,
    className: "hover:bg-[#FF0000]",
  },
];

const items = [
  { label: "Inicio", href: "/" },
  { label: "Municipio", href: "/municipio" },
  { label: "Noticias", href: "/noticias" },
  { label: "Contacto", href: "/contacto" },
];

const municipioItems = [
  { label: "Alcalde", href: "/municipio/alcalde" },
  { label: "Concejo Municipal", href: "/municipio/concejo-municipal" },
  { label: "Directorio", href: "/municipio/directorio" },
  { label: "Ordenanzas", href: "/municipio/ordenanzas" },
  { label: "Reglamentos", href: "/municipio/reglamentos" },
  { label: "Historia", href: "/municipio/historia" },
];

export const ChevronDown = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="m19.92 8.95-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={1.5}
      />
    </svg>
  );
};

export const NavbarComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMunicipioOpen, setIsMunicipioOpen] = useState(false);
  const navbarRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  // Efecto para manejar el cambio de tamaño de la pantalla
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 768) {
        setIsOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const icons = {
    chevron: <ChevronDown fill="currentColor" size={16} />,
  };

  useEffect(() => {
    const handleScroll = () => {
      // Calcular el 10% de la altura total del documento
      const scrollThreshold = document.documentElement.scrollHeight * 0.1;
      // Verificar si el scroll actual supera el umbral del 10%
      const scrolled = window.scrollY > scrollThreshold;
      setIsScrolled(scrolled);
    };

    // Verificar el scroll al montar el componente
    handleScroll();

    // Agregar el event listener
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Limpiar el event listener al desmontar
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
        ref={navbarRef}
      >
        <SocialMediaBar
          socialLinks={socialLinks}
          transparencyLinks={transparencyLinks}
        />
        <Navbar
          className={`${
            isScrolled ? "bg-primary" : "md:bg-transparent bg-primary"
          } text-white fixed md:mt-social h-16 md:h-30 transition-all duration-300`}
          classNames={{
            item: [
              "flex",
              "relative",
              "items-center",
              "data-[active=true]:after:content-['']",
              "data-[active=true]:after:absolute",
              "data-[active=true]:after:bottom-0",
              "data-[active=true]:after:left-0",
              "data-[active=true]:after:right-0",
              "data-[active=true]:after:h-[2px]",
              "data-[active=true]:after:rounded-[2px]",
              "data-[active=true]:after:bg-primary",
            ],
          }}
          isBlurred={false}
          onMenuOpenChange={() => {
            setIsMunicipioOpen(false);
            setIsMenuOpen;
          }}
        >
          <NavbarContent className="">
            <NavbarBrand className="gap-4">
              <img
                src={logo}
                className="hidden md:block logo max-w-22 py-4"
                style={{ filter: "brightness(0) invert(1)" }}
                alt="Logo"
              />
              <div className="gap-2 inline-flex logo md:hidden size-10">
                <img src={logoFigure} className="max-w-22" alt="Logo Color" />
                <img src={logoText} className="max-w-26" alt="Logo Color" />
              </div>
            </NavbarBrand>
            <NavbarMenuToggle
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="md:hidden"
            />
          </NavbarContent>
          <NavbarContent className="hidden md:flex gap-4" justify="center">
            {items.map((item, index) =>
              index === 1 ? (
                <Dropdown
                  key={`dropdown-${index}`}
                  color="primary"
                  isOpen={isOpen}
                  onOpenChange={setIsOpen}
                >
                  <NavbarItem>
                    <DropdownTrigger
                      className={`${isScrolled ? "hover:text-secondary" : ""}`}
                    >
                      <Button
                        disableRipple
                        className="p-0 bg-transparent data-[hover=true]:bg-transparent text-white uppercase text-xl"
                        radius="sm"
                        variant="light"
                        endContent={icons.chevron}
                        href={item.href}
                      >
                        {item.label}
                      </Button>
                    </DropdownTrigger>
                  </NavbarItem>
                  <DropdownMenu
                    aria-label="Atributos Municipio"
                    classNames={{
                      base: ["bg-primary"],
                    }}
                  >
                    {municipioItems.map((item, index) => (
                      <DropdownItem
                        key={`item.label-${index}`}
                        textValue={item.label}
                      >
                        <Link
                          className="text-white uppercase text-xl"
                          href={item.href}
                        >
                          {item.label}
                        </Link>
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              ) : (
                <NavbarItem key={`item.label-${index}`}>
                  <Link
                    className={`text-white uppercase text-xl ${
                      isScrolled ? "hover:text-secondary" : ""
                    }`}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </NavbarItem>
              )
            )}
            <NavbarMenu className="bg-primary flex flex-col justify-between">
              <div>
                {items.map((item, index) =>
                  index === 1 ? (
                    <div key={`item.label-${index}`}>
                      <NavbarMenuItem
                        className="hover:text-secondary cursor-pointer"
                        onClick={() => setIsMunicipioOpen(!isMunicipioOpen)}
                      >
                        <div className="flex justify-between items-center w-full uppercase py-2">
                          <span>{item.label}</span>
                          <span
                            className={`transition-transform ${
                              isMunicipioOpen ? "rotate-180" : ""
                            }`}
                          >
                            <ChevronDown fill="currentColor" size={16} />
                          </span>
                        </div>
                      </NavbarMenuItem>
                      {isMunicipioOpen && (
                        <div className="pl-4">
                          {municipioItems.map((subItem, subIndex) => (
                            <NavbarMenuItem key={`subitem-${subIndex}`}>
                              <Link
                                className="w-full uppercase py-2 text-gray-200 hover:text-secondary text-lg"
                                href={subItem.href}
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {subItem.label}
                              </Link>
                            </NavbarMenuItem>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavbarMenuItem key={`item.label-${index}`}>
                      <Link
                        className="w-full uppercase py-2 hover:text-secondary"
                        color="white"
                        href={item.href}
                        size="lg"
                      >
                        {item.label}
                      </Link>
                    </NavbarMenuItem>
                  )
                )}
              </div>
              <div className="flex flex-col items-center gap-8 pb-14">
                <div className="w-full flex flex-col gap-2 text-white">
                  {transparencyLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full text-center text-xs py-2 hover:opacity-75 transition duration-300 ${
                        index < transparencyLinks.length - 1
                          ? "border-b border-gray-500"
                          : ""
                      }`}
                    >
                      <div>{link.label}</div>
                      <div className="text-accent text-lg uppercase">
                        {link.subLabel}
                      </div>
                    </a>
                  ))}
                </div>
                <div className="flex justify-center gap-4 text-white">
                  {socialLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      className={`text-2xl p-3 rounded-full ${item.className} transition-colors duration-300`}
                    >
                      <FontAwesomeIcon
                        icon={item.icon}
                        className={`${
                          item.name !== "Facebook" ? "relative top-0.5" : ""
                        }`}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </NavbarMenu>
          </NavbarContent>
        </Navbar>
      </div>
    </>
  );
};
