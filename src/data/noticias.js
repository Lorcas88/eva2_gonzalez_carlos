const newsImagesModules = import.meta.glob(
  "../assets/images/news/**/*.{png,jpg,jpeg,svg}",
  { eager: true }
);

// 2. Importa todas las imágenes de la carpeta news
const newsImages = {};
Object.entries(newsImagesModules).forEach(([path, module]) => {
  // Extraer el ID de la noticia del path, ejemplo: "../assets/images/news/noticia-1/principal.jpg"
  const match = path.match(/noticia-(\d+)/);
  if (!match) return;
  const id = match[1];

  if (!newsImages[id]) newsImages[id] = [];
  newsImages[id].push(module.default);
});

// Categorías disponibles
export const categories = [
  { id: "todos", name: "Todas las categorías" },
  { id: "noticias", name: "Noticias" },
  { id: "talleres", name: "Talleres" },
  { id: "beneficios", name: "Beneficios" },
  { id: "infraestructura", name: "Infraestructura" },
  { id: "salud", name: "Salud" },
  { id: "agricultura", name: "Agricultura" },
];

// Datos de las noticias sin procesar
export const newsData = [
  {
    id: 5,
    title:
      "Universidad Autónoma de Chile lidera estudio para la miel de Cholchol",
    date: "13/08/2025",
    category: "Agricultura",
    images: newsImages[5]
      ? [
          { src: newsImages[5][0], alt: "Imagen principal", isMain: true },
          ...newsImages[5].slice(1).map((img, index) => ({
            src: img,
            alt: `Imagen adicional ${index + 1}`,
            isMain: false,
          })),
        ]
      : [],
    excerpt:
      "Investigación busca potenciar la producción local de miel con un enfoque en sus propiedades nutricionales únicas.",
    content: `
  Con el propósito de aportar conocimiento científico al desarrollo productivo local y fortalecer la apicultura en La Araucanía, la Universidad Autónoma de Chile, a través de su Instituto de Ciencias Aplicadas (ICA), ha iniciado un estudio inédito para caracterizar nutricionalmente las mieles producidas en la comuna de Cholchol y sus sectores rurales. El convenio de colaboración con la Municipalidad de Cholchol permitirá dotar de identidad territorial a este producto y abrir nuevas oportunidades de comercialización.
  
  Este proyecto pionero en la región se enfoca en analizar el contenido de minerales, azúcares y otras propiedades distintivas de las mieles locales. La meta es generar información técnica que permita a los apicultores acceder a mercados más exigentes, tanto a nivel nacional como internacional.
  
  **Según explicó el Dr. Carlos Peña, académico senior del ICA:** "Este convenio colaborativo nace de una inquietud de la Universidad por conocer el contenido nutricional de las mieles de la zona. A partir del contacto con el municipio, su alcalde y los apicultores locales, comenzamos un trabajo conjunto para entregar un etiquetado nutricional con información técnica que les permita acceder a mejores mercados".
  
  El alcalde de Cholchol, **Álvaro Labraña**, señaló que este convenio representa una oportunidad para que los apicultores conozcan el valor nutricional de su miel, avanzando hacia una producción con identidad local y mayor valor agregado. 
  
  > "Como municipio estamos comprometidos en abrir caminos que fortalezcan el trabajo del mundo rural y les permitan acceder a mercados más exigentes y justos"
  
  Además del componente científico, el ICA apoyará a los productores en el desarrollo de modelos de negocios más sostenibles y competitivos. Está prevista la implementación de una sala de procesamiento, financiada por la municipalidad, que permitirá a los apicultores conocer mejor las propiedades de su miel y posicionarla con valor agregado.
  
  El Dr. Peña agregó que se está preparando un convenio específico para avanzar en infraestructura clave. El objetivo es que los productores puedan comprender los componentes de su miel, sus propiedades benéficas, y así posicionarse en mercados más exigentes.
  
  Apicultores locales también expresaron su entusiasmo. **Lorenzo Huenulaf**, del sector Tranahuillin de la comunidad mapuche Calfulaf, lleva más de 40 años dedicado a la apicultura y destacó la resistencia de sus abejas criollas y cómo utiliza castaños para enriquecer su miel. 
  
  Por su parte, **Nominanda Isler**, de Renaco Pastale, enfatizó: 
  > "Sin las abejas no hay vida... esta ayuda nos permitirá potenciar nuestro rubro y darle el realce que merece la apicultura."
  
  Esta iniciativa combina respaldo institucional, innovación técnica y enfoque territorial, posicionando a Cholchol como un referente regional en apicultura sostenible.
      `,
  },
  {
    id: 4,
    title:
      "100 jóvenes de Cholchol son beneficiados con becas para sus estudios superiores",
    date: "26/05/2025",
    category: "Noticias",
    images: newsImages[4]
      ? [
          { src: newsImages[4][0], alt: "Imagen principal", isMain: true },
          ...newsImages[4].slice(1).map((img, index) => ({
            src: img,
            alt: `Imagen adicional ${index + 1}`,
            isMain: false,
          })),
        ]
      : [],
    excerpt:
      "Programa de becas municipales beneficiará a estudiantes de la comuna para continuar su formación profesional.",
    content: `
  En una emotiva ceremonia llevada a cabo en el auditorio municipal, la Municipalidad de Cholchol, encabezada por el alcalde **Álvaro Labraña** y el Concejo Municipal, entregó este año **100 becas municipales** a estudiantes de educación superior de la comuna. Esta iniciativa reafirma el firme compromiso del municipio con el acceso equitativo a la educación y el apoyo al desarrollo académico de los jóvenes.
  
  El programa de Becas Municipales tiene como objetivo principal aliviar la carga económica de las familias, facilitando que los estudiantes puedan financiar gastos esenciales como transporte, materiales, alimentación y otros asociados a su formación en instituciones técnico-profesionales y universidades.
  
  En su discurso, el alcalde Labraña destacó:  
  
  > "Como administración, creemos firmemente que la educación es la base para el desarrollo de nuestra comuna. Estas becas representan un esfuerzo conjunto por brindar más oportunidades a nuestros jóvenes para que puedan cumplir sus sueños".
  
  Además, señaló que el respaldo del Concejo Municipal ha sido clave para ampliar la cobertura del programa y adelantó que "esperamos, con el tiempo, aumentar la cantidad de beneficiarios el próximo año".
  
  ## Testimonios de beneficiarios
  
  **Tania Benítez**, estudiante de Fonoaudiología en la Universidad Católica de Temuco:
  
  > "Quiero darle las gracias al municipio por esta gran ayuda... nos permite motivarnos para seguir estudiando. Las herramientas están, y el municipio siempre estará disponible para ayudarnos".
  
  **Leslie Romero**, estudiante de Educación de Párvulos:
  
  > "Este aporte es muy significativo, ya que ayuda mucho para poder costear pasajes y materiales... es un apoyo fundamental para mí y mi familia".
  
  **Paula Huenul**, madre de un beneficiario de Periodismo:
  
  > "Como mamá me siento súper contenta de recibir esta ayuda... los recursos son escasos y esta beca significa un gran apoyo para nosotros".
  
  A través de esta iniciativa, la Municipalidad de Cholchol reafirma su compromiso con el desarrollo integral de la juventud local, implementando políticas públicas orientadas a promover la equidad, la retención educativa y el fortalecimiento de los sueños académicos de los jóvenes comunales. Asimismo, se espera que este programa inspire modelos similares en otras comunas de la región.
      `,
  },
  {
    id: 3,
    title:
      "Municipio reconoce a dirigentes sociales que lucharon para que Cholchol sea Comuna",
    date: "29/04/2025",
    category: "Noticias",
    images: newsImages[3]
      ? [
          { src: newsImages[3][0], alt: "Imagen principal", isMain: true },
          ...newsImages[3].slice(1).map((img, index) => ({
            src: img,
            alt: `Imagen adicional ${index + 1}`,
            isMain: false,
          })),
        ]
      : [],
    excerpt:
      "Por primera vez en la historia de la comuna el municipio, liderado por el alcalde, Álvaro Labraña, rindió homenaje a los vecinos que trabajaron durante años para lograr que Cholchol fuera un territorio autónomo y se independizara de Nueva Imperial en el año 2004.",
    content: `
  En una emotiva ceremonia el municipio de Cholchol, encabezado por el alcalde **Álvaro Labraña**, rindió homenaje a los vecinos y dirigentes sociales que, con su compromiso y esfuerzo, formaron parte fundamental del proceso que permitió la creación de la comuna hace más de dos décadas.
  
  El significativo evento que se llevó a cabo en dependencias del edificio municipal reunió a diversas autoridades, entre ellas:
  
  - **Senadores**: José García Ruminot y Jaime Quintana
  - **Directora del FOSIS**: Tamara Torres
  - **Concejales**: Bernardita Viscarra, Ismel Cayul, Andrés Navarrete y Gonzalo Troppa
  
  Además, asistieron representantes de organizaciones sociales y vecinos, quienes reconocieron el legado de aquellos líderes que formaron parte del Comité "Pro-Restitución de la Comuna de Cholchol" y lucharon por la autonomía administrativa de la zona.
  
  ## Reconocimiento Histórico
  
  Durante la ceremonia, el alcalde Labraña entregó distinciones a quienes lideraron históricas gestiones y movilizaciones para lograr que Cholchol se independizara de Nueva Imperial y fuera oficialmente reconocida como comuna el **12 de abril de 2004**. Además, se realizó un reconocimiento póstumo a líderes que fueron actores claves en este proceso.
  
  ## Palabras del Alcalde
  
  > "Como municipio estamos pagando una deuda histórica con nuestros vecinos. Hoy es un día donde marcamos un hito, donde reconocimos a quienes hicieron posible que Cholchol se transformara en una comuna... es un acto de justicia que llega luego de 21 años, donde nunca antes se reconoció su tremenda labor."
  
  ## Testimonios
  
  **María Ignacia Manríquez**, dirigente social del Comité Procomuna:
  
  > "Altamente agradecida, muy agradecida porque esto motiva a los dirigentes, a las personas a soñar y a pensar que se puede contar con el apoyo de la autoridad y con eso, se pueden lograr muchas cosas... esto nos va a motivar aún más a seguir luchando por nuestro Cholchol".
  
  **Elisa Manríquez**, miembro del comité de adelanto:
  
  > "Estoy muy sorprendida, como muchos de los que estamos aquí. Muy emocionada, porque esto se pudo haber hecho muchos años atrás y se valora... Feliz de que se haga justicia y que nos reconozcan en vida".
  
  ## Cierre de la Ceremonia
  
  La ceremonia finalizó en el frontis de la municipalidad, donde se instaló una escultura a gran escala de una trapelacucha, figura representativa del pueblo mapuche, junto a una placa conmemorativa en honor al Comité Procomuna, reconociendo su invaluable aporte al desarrollo de Cholchol.
      `,
  },
  {
    id: 2,
    title: "Movilización para estudiantes vespertinos de Cholchol",
    date: "03/02/2025",
    category: "Beneficios",
    images: newsImages[2]
      ? [
          { src: newsImages[2][0], alt: "Imagen principal", isMain: true },
          ...newsImages[2].slice(1).map((img, index) => ({
            src: img,
            alt: `Imagen adicional ${index + 1}`,
            isMain: false,
          })),
        ]
      : [],
    excerpt:
      "Nuevo servicio de transporte para facilitar el traslado de estudiantes de educación vespertina.",
    content: `
  La Municipalidad de Cholchol informa a los y las estudiantes vespertinos de la comuna que se encuentra disponible un servicio de **movilización especial** para facilitar su traslado hacia y desde los recintos educativos. La iniciativa busca reducir las barreras de transporte y promover la continuidad del estudio en jornadas vespertinas.
  
  ## Requisitos para postular al sistema de movilización
  
  - Fotocopia de cédula de identidad
  - Certificado de alumno regular
  - Horario de clases
  - Correo electrónico de contacto
  - Dirección de la casa de estudios
  - Número de teléfono
  - Registro Social de Hogares
  
  ## Plazos de postulación
  
  El periodo de inscripción estará abierto **desde el martes 25 hasta el viernes 28 de marzo**, y se asignarán **30 cupos** exclusivamente por orden de inscripción. 
  
  > **Importante**: Se recomienda enviar la documentación lo antes posible para asegurar el acceso al beneficio.
  
  ## Más información
  
  Esta movilización representa una medida concreta del municipio para apoyar la educación y facilitar que los jóvenes puedan asistir sin contratiempos a sus clases. El programa promueve la igualdad de oportunidades y la inclusión, asegurando que ningún estudiante quede fuera por dificultades de traslado.
  
  ## Punto de atención
  
  Los interesados pueden acercarse a las oficinas de **DIDECO** (Dirección de Desarrollo Comunitario), donde atenderá la encargada **Irma Millapan**.
  
  ### También disponible:
  - Formulario digital en la plataforma web municipal
  - Acompañamiento telefónico o presencial previa coordinación
  - Horario de atención: Lunes a viernes de 8:30 a 14:00 hrs
  
  Para más información, comunicarse al teléfono [número de contacto] o al correo [correo de contacto].
      `,
  },
  {
    id: 1,
    title: "Programa beca Municipal Año 2025",
    date: "16/01/2025",
    category: "Beneficios",
    images: newsImages[1]
      ? [
          { src: newsImages[1][0], alt: "Imagen principal", isMain: true },
          ...newsImages[1].slice(1).map((img, index) => ({
            src: img,
            alt: `Imagen adicional ${index + 1}`,
            isMain: false,
          })),
        ]
      : [],
    excerpt:
      "Convocatoria abierta para postular a las becas municipales de educación superior 2025.",
    content: `
  # Programa Beca Municipal 2025
  
  El Programa Beca Municipal de la Municipalidad de Cholchol está diseñado para **apoyar económicamente la formación académica** de jóvenes estudiantes residentes en la comuna. La iniciativa busca garantizar que puedan completar sus estudios de manera adecuada, contribuyendo así al desarrollo educativo local.
  
  ## ¿A quiénes va dirigido?
  
  Estudiantes de educación superior que:
  - Residen en la comuna de Cholchol
  - Han demostrado buen rendimiento académico
  - Se encuentran en situación socioeconómica vulnerable
  
  ## Requisitos para postular
  
  1. **Residencia**: Acreditada en la comuna de Cholchol
  2. **Matrícula**: En institución de educación superior reconocida por el Mineduc
  3. **Situación socioeconómica**: 
     - Registro Social de Hogares entre 40% y 60% de vulnerabilidad
     - O en situación de mayor vulnerabilidad
  4. **Rendimiento académico**:
     - Estudios superiores: promedio ≥ 5.0
     - Egresados de enseñanza media (primera postulación): promedio ≥ 5.5
  
  ## Documentación requerida
  
  ### Documentos obligatorios:
  - [ ] Formulario de postulación completo
  - [ ] Fotocopia de cédula de identidad (ambos lados)
  - [ ] Certificado de alumno regular vigente
  - [ ] Concentración de notas del último período
  - [ ] Cartola del Registro Social de Hogares
  - [ ] Declaración de gastos mensuales (formato municipal)
  - [ ] Comprobante de cuenta RUT activa
  
  ### Acreditación de ingresos (según corresponda):
  
  #### Trabajadores dependientes:
  - Contrato de trabajo vigente
  - Liquidaciones de sueldo (últimos 3 meses)
  
  #### Trabajadores informales:
  - Informe social emitido por asistente social del municipio
  
  #### Trabajadores independientes:
  - Últimas 3 declaraciones de IVA
  - O boletas de honorarios
  
  ## Fechas importantes
  
  - **Período de postulación**: 
    - Del lunes 17 al viernes 21 de marzo
    - Horario: 8:30 a 14:00 hrs
  - **Lugar**: 
    - Oficinas de DIDECO (segundo piso de la Municipalidad)
    - Dirección: [Dirección completa]
  
  ## Recomendaciones
  
  - Presentar documentación con anticipación
  - Verificar que toda la documentación esté completa
  - En caso de dudas, acercarse a DIDECO en horario de atención
  
  ## Contacto
  
  - **Encargada del programa**: [Nombre completo]
  - **Teléfono**: [Número de contacto]
  - **Correo electrónico**: [correo@contacto.cl]
  
  > **Importante**: La no presentación de algún documento o el incumplimiento de los requisitos será causal de rechazo de la postulación.
      `,
  },
];
