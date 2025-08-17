import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { newsData } from "../data/noticias";
import { NavbarComponent } from "../components/Navbar";

// Componente para renderizar enlaces en el markdown
const LinkRenderer = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-accent hover:underline"
  >
    {children}
  </a>
);

// Componente para renderizar títulos con estilos personalizados
const HeadingRenderer = ({ level, children }) => {
  const Tag = `h${level}`;
  const baseStyle = "font-bold my-4";
  const styles = {
    1: "text-3xl",
    2: "text-2xl",
    3: "text-xl",
    4: "text-lg",
    5: "text-base",
    6: "text-base",
  };

  return (
    <Tag className={`${baseStyle} ${styles[level] || ""}`}>{children}</Tag>
  );
};

const NoticiaDetalle = () => {
  const { id } = useParams();
  const noticia = newsData.find((item) => item.id === parseInt(id));

  if (!noticia) {
    return (
      <div className="min-h-screen bg-primary pt-16">
        <NavbarComponent />
        <div className="container mx-auto p-4 md:pt-28 max-w-5xl">
          <div className="bg-white rounded-xl p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Noticia no encontrada
            </h1>
            <p className="text-gray-600 mb-6">
              La noticia que buscas no existe o ha sido eliminada.
            </p>
            <Link
              to="/noticias"
              className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Volver a noticias
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      <NavbarComponent />
      <main className="pt-16">
        <div className="container mx-auto p-4 md:pt-28 max-w-5xl">
          <article className="bg-white rounded-xl overflow-hidden shadow-lg">
            {/* Imagen principal */}
            {noticia.images && noticia.images[0] && (
              <div className="h-96 overflow-hidden">
                <img
                  src={noticia.images[0].src}
                  alt={noticia.images[0].alt || noticia.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center text-sm text-gray-500 mb-4">
                <span className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-1.5"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {noticia.date}
                </span>
                <span className="mx-2">•</span>
                <span className="font-medium text-primary">
                  {noticia.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {noticia.title}
              </h1>

              <div className="prose max-w-none text-gray-700 mb-8 prose-headings:font-sans prose-p:my-4 prose-ul:list-disc prose-ol:list-decimal prose-li:my-1 prose-strong:font-bold prose-em:italic prose-blockquote:border-l-4 prose-blockquote:border-gray-300 prose-blockquote:pl-4 prose-blockquote:italic">
                <ReactMarkdown
                  components={{
                    a: LinkRenderer,
                    h1: (props) => <HeadingRenderer level={1} {...props} />,
                    h2: (props) => <HeadingRenderer level={2} {...props} />,
                    h3: (props) => <HeadingRenderer level={3} {...props} />,
                    h4: (props) => <HeadingRenderer level={4} {...props} />,
                    h5: (props) => <HeadingRenderer level={5} {...props} />,
                    h6: (props) => <HeadingRenderer level={6} {...props} />,
                    img: ({ src, alt }) => (
                      <img
                        src={src}
                        alt={alt}
                        className="my-4 rounded-lg shadow-md max-w-full h-auto"
                      />
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4 text-gray-600">
                        {children}
                      </blockquote>
                    ),
                    code: ({ inline, children }) => (
                      <code
                        className={`${
                          inline
                            ? "bg-gray-100 px-1 py-0.5 rounded"
                            : "block bg-gray-100 p-4 rounded my-4 overflow-x-auto"
                        }`}
                      >
                        {children}
                      </code>
                    ),
                  }}
                >
                  {noticia.content}
                </ReactMarkdown>
              </div>

              {/* Galería de imágenes adicionales */}
              {noticia.images && noticia.images.length > 1 && (
                <div className="mt-12">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">
                    Galería de imágenes
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {noticia.images.slice(1).map((image, index) => (
                      <div
                        key={index}
                        className="rounded-lg overflow-hidden shadow-md"
                      >
                        <img
                          src={image.src}
                          alt={
                            image.alt ||
                            `Imagen ${index + 1} de ${noticia.title}`
                          }
                          className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-12 pt-6 border-t border-gray-200">
                <Link
                  to="/noticias"
                  className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-2"
                  >
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  Volver a noticias
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
};

export default NoticiaDetalle;
