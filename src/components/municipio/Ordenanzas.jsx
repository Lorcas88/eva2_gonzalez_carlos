// src/pages/Ordenanzas.jsx
import React, { useMemo, useState } from "react";

const ORDENANZAS = [
  {
    title:
      "ORDENANZA MUNICIPAL DE DERECHOS MUNICIPALES POR CONCESIONES, PERMISOS, PROPAGANDA, OCUPACIÓN DE BIENES Y OTROS SERVICIOS",
    href: "https://drive.google.com/file/d/1lhXfI9-e6XiJROtFgoQD9iL7FFKXBoKs/view",
  },
  {
    title: "ORDENANZA MUNICIPAL DE GESTIÓN Y PROTECCIÓN AMBIENTAL",
    href: "https://drive.google.com/file/d/1LrjmWTfXl-XY5RRVZ4xtSmRXACQihfil/view",
  },
  {
    title: "ORDENANZA MUNICIPAL DE PATENTES CIPA",
    href: "https://drive.google.com/file/d/1voRBMhuAKavVZyxyGeMhi_f6bIojxzDQ/view",
  },
  {
    title: "ORDENANZA MUNICIPAL DE PARTICIPACIÓN CIUDADANA",
    href: "https://drive.google.com/file/d/1aCs3SCr_Cs_MB6cSImF7GVGSSGGbINj9/view",
  },
  {
    title: "ORDENANZA QUE FIJA PATENTES LIMITADAS DE ALCOHOLES",
    href: "https://drive.google.com/file/d/1tHetqMWeKcbZN8Og-lsg5Oui1DA0fGsJ/view",
  },
];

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

const FileIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-gray-700 group-hover:text-primary"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
};

const ChevronRightIcon = () => {
  return (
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
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
};

export default function Ordenanzas() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ORDENANZAS;
    return ORDENANZAS.filter((o) => o.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="py-8">
      <h1 className="text-3xl mb-4 @container text-center uppercase">
        Ordenanzas
      </h1>

      {/* Search */}
      <div className="mb-6">
        <label htmlFor="search" className="sr-only">
          Buscar ordenanzas
        </label>
        <div className="relative">
          <input
            id="search"
            type="text"
            placeholder="Buscar: participación, patentes, ambientales…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-primary">
            <SearchIcon />
          </span>
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
          No se encontraron resultados para <strong>“{query}”</strong>.
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((o, i) => (
            <li key={i}>
              <a
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
              >
                {/* icono tipo archivo/pdf */}
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100 transition group-hover:bg-primary/10">
                  <FileIcon />
                </span>

                <div className="flex min-w-0 flex-col">
                  <h3 className="text-base font-semibold text-gray-900">
                    {o.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                      PDF/Documento
                    </span>
                  </div>
                </div>

                {/* chevron */}
                <span
                  aria-hidden="true"
                  className="ml-auto hidden self-center text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-primary md:inline"
                >
                  <ChevronRightIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {/* Nota opcional */}
      <p className="mt-6 text-sm text-gray-500">
        ¿Falta alguna ordenanza? Contáctanos para solicitar su incorporación al
        repositorio.
      </p>
    </div>
  );
}
