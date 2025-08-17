// src/pages/Ordenanzas.jsx
import React, { useMemo, useState } from "react";

const reglamentos = [
  {
    title: "COSOC 2024-2028",
    href: "https://drive.google.com/file/d/1ViKcbh8TAHr_4shZczUGtQ-IUxUcPt66/view?usp=drive_link",
  },
  {
    title: "REGLAMENTO INTERNO MUNICIPAL",
    href: "https://drive.google.com/file/d/1aEImRDtT3p80mmVl4UVnB_owa6AWxi4K/view?usp=sharing",
  },
  {
    title: "REGLAMENTO DE CONCURSOS PÚBLICOS",
    href: "https://drive.google.com/file/d/1KU-1LskVMrBZbwzAMgbMoyblZg2lW6un/view?usp=drive_link",
  },
  {
    title: "MANUAL DE PROCEDIMIENTO DE ADQUISICIONES",
    href: "https://drive.google.com/file/d/1inkkqa9EGw5_OPZIS7Qv27saOZMBxzdG/view?usp=sharing",
  },
  {
    title: "INSTRUCTIVO DE PROCESOS INTERNOS",
    href: "https://drive.google.com/file/d/1gMI8XPlf4lT5XFcOdE7yPdsIo8n5xKgD/view?usp=sharing",
  },
  {
    title: "PLAN DE DESARROLLO COMUNAL",
    href: "https://drive.google.com/file/d/1Ts89HehCiXWcN19l8W0HBA7GWlGvaTR_/view?usp=sharing",
  },
  {
    title:
      "REGLAMENTO DE ASIGNACIÓN DE AYUDAS SOCIALES MUNICIPALIDAD DE CHOLCHOL",
    href: "https://drive.google.com/file/d/1f9lfaMqRYj_8K6g6G5pe_fjKa5jiXxaT/view?usp=sharing",
  },
  {
    title:
      "REGLAMENTO DE USO Y CIRCULACIÓN DE VEHICULOS MUNICIPALES Y BITÁCORAS",
    href: "https://drive.google.com/file/d/1Xsm609MThAR7oBljWsXNIUqN5LD-xK7E/view?usp=sharing",
  },
  {
    title: "REGLAMENTO DE CAPACITACIÓN MUNICIPAL",
    href: "https://drive.google.com/file/d/1o_S1VXQjkCpxgQ5GOEtT-KEaQr99-eFP/view?usp=sharing",
  },
  {
    title: "PLAN COMUNAL PARA LA REDUCCIÓN DEL RIESGO DE DESASTRES 2024-2027",
    href: "https://drive.google.com/file/d/17e3_aFiaOI4eSP-3jgAKi3A4HejkeIsY/view?usp=sharing",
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

export default function Reglamentos() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return reglamentos;
    return reglamentos.filter((o) => o.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="py-8">
      <h1 className="text-3xl mb-4 text-center uppercase">Reglamentos</h1>

      {/* Search */}
      <div className="mb-6">
        <label htmlFor="search" className="sr-only">
          Buscar reglamentos
        </label>
        <div className="relative">
          <input
            id="search"
            type="text"
            placeholder="Buscar: reglamentos, documentos, etc."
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
        ¿Falta algún reglamento? Contáctanos para solicitar su incorporación al
        repositorio.
      </p>
    </div>
  );
}
