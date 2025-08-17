import { useLocation } from "react-router-dom";
import concejoMunicipal from "../../assets/images/municipio/concejo_municipal.jpg";

const ConcejoMunicipal = () => {
  const location = useLocation();
  return (
    <div className="text-white">
      <h1 className="text-3xl mb-4 @container text-center uppercase">
        Concejo Municipal
      </h1>
      <div className="block md:flex md:justify-center gap-4">
        <img
          src={concejoMunicipal}
          className="md:w-1/2 md:h-120 md:mb-0 mb-4"
          alt="Concejo Municipal"
        />
        <div>
          <p className="mb-2">
            El Concejo Municipal de la comuna de Cholchol está integrado por el
            Alcalde y seis concejales, quienes en conjunto tienen la misión de
            representar a la comunidad, fiscalizar la administración municipal y
            colaborar en el desarrollo de iniciativas que contribuyan al
            bienestar de los vecinos.
          </p>
          <p className="mb-2">
            Los concejales cumplen un rol fundamental en la toma de decisiones,
            el análisis de proyectos y la generación de acuerdos que buscan
            mejorar la calidad de vida de la comuna. Su trabajo se centra en
            velar por la transparencia, el buen uso de los recursos municipales
            y la participación ciudadana.
          </p>
          <p className="mb-2 font-bold">Concejales</p>
          <ul className="list-disc list-inside mb-2">
            <li>Bernardita Viscarra Astudillo</li>
            <li>Diego Millao Collio</li>
            <li>Ismael Cayul Coñuenao</li>
            <li>Alejandra Nataly Mellico Contreras</li>
            <li>Andrés Navarrete Painemal</li>
            <li>Gonzalo Tropa Huircalaf</li>
          </ul>
          <p className="mb-2">
            El Concejo Municipal se reúne periódicamente en sesiones públicas,
            donde se debaten y aprueban las distintas materias que inciden en la
            gestión comunal. Estas instancias son también una oportunidad para
            que los vecinos se informen y participen activamente en los procesos
            municipales.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConcejoMunicipal;
