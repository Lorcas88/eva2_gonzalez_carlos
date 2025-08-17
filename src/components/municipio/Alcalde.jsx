import { useLocation } from "react-router-dom";
import alcalde from "../../assets/images/municipio/alcalde.jpg";

const Alcalde = () => {
  const location = useLocation();
  return (
    <div className="text-white">
      <h1 className="text-3xl mb-4 @container text-center uppercase">
        Alcalde
      </h1>
      <div className="block md:flex md:justify-center gap-4">
        <img
          src={alcalde}
          className="md:w-1/2 md:h-150 md:mb-0 mb-4"
          alt="Alcalde de Cholchol"
        />
        <div>
          <p className="font-bold mb-2">Queridos vecinos:</p>
          <p className="mb-2">
            Hoy día ha sido un proceso hermoso, estamos iniciando un tremendo
            compromiso que adquirimos en Cholchol con los que confiaron en
            nosotros y también por lo que no lo hicieron, porque este alcalde va
            a trabajar para toda la comuna sin ninguna excepción, vamos a
            comprometer el desarrollo. Primero colocar la transparencia y las
            capacidades para poder comenzar a trabajar de la mejor manera”.
          </p>
          <p className="mb-2">
            Tenemos un tremendo desafío, poder construir una nueva historia en
            la comuna, una historia que hable de progreso. Hoy somos la última
            comuna de la región en inversión, vamos a tocar las puertas que sean
            necesarias para que Cholchol comience a dar buenas noticias, no
            podemos seguir siendo una comuna carente de recursos y fuente de
            noticias problemáticas, nos vamos a preocupar y ocupar para que esas
            cosas cambien.
          </p>
          <p className="mb-2">
            Tenemos complicaciones en tema de salud, en caminos rurales no
            tenemos maquinaria, tenemos muchos comités de viviendas que llevan
            muchos años esperando su casa, vamos a comprometer y trabajar para
            que en estos cuatro años podamos, como nunca antes, traer inversión
            en materia de vivienda, es un compromiso y lo vamos a cumplir, es el
            mandato de la gente. Nos caracterizamos por tener una cercanía
            importante con la gente, no tuve la necesidad de mentir a alguien
            para conseguir un voto, puedo caminar tranquilo por las calles.
          </p>
          <p className="mb-2">
            Agradecer, soy una persona muy creyente en Dios, nos convertimos en
            el segundo alcalde en votación, en porcentaje. Dios tiene un
            propósito, a las personas creyentes pedimos que nos tengan en sus
            oraciones para poder desarrollar nuestras tareas.
          </p>
          <div>
            <p className="font-bold">Álvaro Labrana Opazo</p>
            <p>Alcalde de Cholchol</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alcalde;
