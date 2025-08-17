import React from "react";
import { useNavigate } from "react-router-dom";
import { newsData } from "../data/noticias";
import { Card, CardHeader, Image } from "@heroui/react";
import image from "../assets/images/news/noticia-1/galeria-0.jpg";

export const NoticiasSection = () => {
  const navigate = useNavigate();
  const handleAllNews = () => {
    navigate(`/noticias`);
  };
  const handleNews = (item) => {
    navigate("/noticias/", { state: { newsItem: item } });
  };
  // Obtener las 4 noticias más recientes
  const noticiasRecientes = newsData.slice(0, 4);

  return (
    <section className="p-4 bg-secondary">
      <div className="container max-w-5xl mx-auto">
        <h2 className="text-3xl text-primary uppercase text-center font-semibold pb-4 max-w-5xl mx-auto">
          Últimas Noticias
        </h2>
        <div className="gap-4 grid grid-cols-1 sm:grid-cols-2 pb-4">
          {noticiasRecientes.map((noticia, index) => {
            const mainImage = noticia.images?.find((img) => img.isMain);

            return (
              <Card
                className="text-white min-h-[150px] max-h-[200px]"
                key={index}
                onClick={() => handleNews(noticia)}
              >
                <CardHeader className="absolute z-10 top-1 flex-col items-start">
                  <p className="text-tiny uppercase font-bold mb-2">
                    {noticia.category}
                  </p>
                  <small className="text-secondary">{noticia.date}</small>
                  <h4 className="font-bold text-large">{noticia.title}</h4>
                </CardHeader>
                {mainImage && (
                  <div className="relative w-full h-full">
                    <Image
                      removeWrapper
                      alt={mainImage.alt || "Imagen de la noticia"}
                      className={`z-0 w-full h-full object-cover rounded-xl aspect-video`}
                      src={mainImage.src}
                    />
                    <div className="absolute inset-0 bg-black/70 rounded-xl"></div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
        <div
          onClick={handleAllNews}
          className="text-accent hover:text-tertiary cursor-pointer font-medium transition-colors"
        >
          Ver todas las noticias →
        </div>
      </div>
    </section>
  );
};
