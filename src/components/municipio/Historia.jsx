import historia1 from "../../assets/images/historia/historia-1.jpg";
import historia2 from "../../assets/images/historia/historia-2.jpg";
import historia3 from "../../assets/images/historia/historia-3.jpg";
import historia4 from "../../assets/images/historia/historia-4.jpg";

const historiaTextos = [
  {
    titulo: "Orígenes de Cholchol",
    texto: `Chol Chol o Cholchol (Mapudungún: Lugar de Cardos) es un pueblo y comuna de la zona sur de Chile,
  de la provincia de Cautín en la región de La Araucanía creada por ley 19.944 del 22 de abril de 2004
  al segregarse de la comuna de Nueva Imperial. Limita al norte con las comunas de Galvarino y Lumaco,
  al este con la de Temuco, al oeste con la Comuna de Carahue y al sur con la Comuna de Nueva Imperial.`,
  },
  {
    titulo: "Siglo XIX: Ocupación de la Araucanía",
    texto: `Durante el proceso de ocupación de la Araucanía, el 4 de noviembre de 1881 ocurrió una sublevación Mapuche
  de la zona de Cholchol, Imperial y Toltén. Entre los días 5 y 6, un grupo de alrededor de 400 hombres atacó
  el fuerte de Lumaco, siendo repelidos por una compañía del batallón Ñuble. Posteriormente, el Coronel Gregorio Urrutia
  avanzó con tropas hacia la zona y ordenó la construcción de un fuerte en la ruca del toqui Ancamilla, origen del
  asentamiento que más tarde daría lugar al pueblo de Cholchol.`,
  },
  {
    titulo: "Misión Anglicana y Educación",
    texto: `En 1896, un grupo de misioneros anglicanos de la Sociedad Misionera de América del Sur llegó a Cholchol
  para ampliar la Misión Araucanía. En 1898 fue establecida la primera escuela con internado de la localidad,
  lo que permitió la alfabetización de comunidades Mapuches en una época de pobreza extrema y analfabetismo.
  Además, se construyó la Iglesia Anglicana La Ascensión y, en 1933, se inauguró el primer hospital de Cholchol.`,
  },
];

// Lista de imágenes independientes (puedes reemplazar con URLs reales)
const historiaImagenes = [historia1, historia2, historia3, historia4];

const Historia = () => {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl mb-4 text-center uppercase">
          Historia de Cholchol
        </h1>

        {/* Secciones de texto */}
        <div className="space-y-12">
          {historiaTextos.map((item, index) => (
            <div key={index}>
              <h2 className="text-2xl font-semibold mb-4">{item.titulo}</h2>
              <p className="leading-relaxed">{item.texto}</p>
            </div>
          ))}
        </div>

        {/* Galería de imágenes */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {historiaImagenes.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md">
              <img
                src={img}
                alt={`Historia ${index + 1}`}
                className="w-full h-64 object-cover transform hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Historia;
