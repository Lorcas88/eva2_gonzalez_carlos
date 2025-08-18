import React, { useState, useMemo } from "react";
import { NavbarComponent } from "../components/Navbar";
import { newsData, categories } from "../data/noticias";
import { Link } from "react-router-dom";
import { Input, Textarea, Select, SelectItem, DateInput } from "@heroui/react";
import { CalendarDate, today } from "@internationalized/date";

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-3.5-3.5" />
  </svg>
);

const CalendarIcon = () => (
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
);

const DeleteIcon = () => (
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
  >
    <path d="M3 6h18"></path>
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
  </svg>
);

const Noticias = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    category: "Noticia",
    content: "",
    image: "",
  });
  const [noticias, setNoticias] = useState(newsData);

  // Función para manejar cambios en el formulario
  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Función para agregar una nueva noticia
  const handleAddNoticia = (e) => {
    e.preventDefault();
    const newNoticia = {
      id: Date.now(),
      title: formData.title,
      excerpt: formData.excerpt,
      category: formData.category,
      date: new Date().toLocaleDateString("es-CL"),
      content: formData.content || formData.excerpt,
      images: formData.image
        ? [{ src: formData.image, alt: formData.title }]
        : [],
    };

    setNoticias([newNoticia, ...noticias]);
    setFormData({
      title: "",
      excerpt: "",
      category: "General",
      content: "",
      image: "",
    });
    setShowAddForm(false);
  };

  // Función para eliminar una noticia
  const handleDeleteNoticia = (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta noticia?")) {
      setNoticias(noticias.filter((noticia) => noticia.id !== id));
    }
  };

  // Filtro para usar el estado local
  const filteredNews = useMemo(() => {
    return noticias.filter((news) => {
      const matchesSearch =
        news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "Todas" || news.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, noticias]);

  return (
    <>
      <NavbarComponent />
      <main className="min-h-screen pt-16 bg-primary">
        <div className="container p-4 md:pt-28 mx-auto max-w-5xl">
          <div className="py-8">
            <h1 className="text-3xl mb-4 text-center uppercase text-white">
              Noticias
            </h1>

            {/* Agregar noticia */}
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="mb-6 mx-auto block bg-white text-primary px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors"
            >
              {showAddForm ? "Cancelar" : "Agregar Noticia"}
            </button>

            {showAddForm && (
              <div className="bg-white rounded-xl p-6 mb-8">
                <h2 className="text-xl font-semibold text-primary mb-4">
                  Nueva Noticia
                </h2>
                <form onSubmit={handleAddNoticia} className="space-y-4">
                  <Input
                    name="Titulo"
                    label="Titulo"
                    size={"md"}
                    type="text"
                    className="text-primary"
                    value={formData.title}
                    onValueChange={(value) => handleInputChange("title", value)}
                    required
                    variant="bordered"
                    validate={(value) => {
                      if (value.length < 10) {
                        return "Debe contener al menos 10 caracteres";
                      }
                    }}
                  />
                  <Textarea
                    name="Resumen"
                    label="Resumen"
                    size={"md"}
                    className="text-primary"
                    value={formData.excerpt}
                    onValueChange={(value) =>
                      handleInputChange("excerpt", value)
                    }
                    required
                    variant="bordered"
                    disableAnimation
                    disableAutosize
                    classNames={{
                      input: "resize-y min-h-[40px]",
                    }}
                    validate={(value) => {
                      if (value && value.length < 30) {
                        return "Debe contener al menos 30 caracteres";
                      }
                    }}
                  />
                  <Textarea
                    name="Contenido"
                    label="Contenido"
                    size={"md"}
                    className="text-primary"
                    value={formData.content}
                    onValueChange={(value) =>
                      handleInputChange("content", value)
                    }
                    required
                    variant="bordered"
                    disableAnimation
                    disableAutosize
                    classNames={{
                      input: "resize-y min-h-[80px]",
                    }}
                    validate={(value) => {
                      if (value.length < 150) {
                        return "Debe contener al menos 150 caracteres";
                      }
                    }}
                  />
                  <Select
                    name="Categoría"
                    label="Seleccione una categoría"
                    size={"md"}
                    value={formData.category}
                    onValueChange={(value) =>
                      handleInputChange("category", value)
                    }
                    required
                    variant="bordered"
                  >
                    {categories
                      .filter((cat) => cat.id !== "todos")
                      .map((categorie) => (
                        <SelectItem
                          key={`select-${categorie.id}`}
                          className="text-primary"
                        >
                          {categorie.name}
                        </SelectItem>
                      ))}
                  </Select>
                  <DateInput
                    name="Fecha"
                    className="max-w-sm"
                    label={"Fecha noticia"}
                  />
                  <div className="flex justify-end space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90"
                    >
                      Publicar Noticia
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Search and Filter */}
            <div className="mb-8">
              <div className="mb-4">
                <label htmlFor="search" className="sr-only">
                  Buscar noticias
                </label>
                <div className="relative">
                  <input
                    id="search"
                    type="text"
                    placeholder="Buscar noticias..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-primary">
                    <SearchIcon />
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category.name
                        ? "bg-white text-primary"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* News Grid */}
            {filteredNews.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-300 bg-white/10 p-8 text-center text-white">
                No se encontraron noticias que coincidan con la búsqueda.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredNews.map((news) => (
                  <article
                    key={news.id}
                    className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div className="relative">
                      <button
                        onClick={() => handleDeleteNoticia(news.id)}
                        className="absolute top-2 right-2 p-2 text-red-500 hover:text-red-700 bg-white/80 rounded-full shadow-md hover:bg-white transition-colors"
                        title="Eliminar noticia"
                        aria-label="Eliminar noticia"
                      >
                        <DeleteIcon />
                      </button>
                      {news.images && news.images.length > 0 && (
                        <div className="h-48 overflow-hidden z-40">
                          <img
                            src={news.images[0].src}
                            alt={news.images[0].alt || news.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center text-sm text-secondary mb-2">
                          <span className="inline-flex items-center">
                            <CalendarIcon />
                            {news.date}
                          </span>
                          <span className="mx-2">•</span>
                          <span className="font-medium text-primary">
                            {news.category}
                          </span>
                        </div>
                        <h2 className="text-xl font-bold text-primary mb-2 line-clamp-2">
                          {news.title}
                        </h2>
                        <p className="text-primary mb-4 line-clamp-3">
                          {news.excerpt}
                        </p>
                        <div className="flex justify-between items-center">
                          <Link
                            to={`/noticias/${news.id}`}
                            className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                          >
                            Leer más
                          </Link>
                          <span className="text-secondary text-xs">
                            {Math.ceil(news.content.split(" ").length / 200)}{" "}
                            min de lectura
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default Noticias;
