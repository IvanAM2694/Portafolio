import type { Localized, Locale } from "../i18n/ui";

/**
 * Contenido profesional del sitio. Fuente: CV v3 (ES) y CV en inglés; todo cambio
 * se hace primero en los CV (.sdd/specs/content-seo.md).
 *
 * Los textos que cambian por idioma son `Localized<T>` ({ es, en }): ambas versiones
 * viven juntas para poder compararlas con los dos CV, y TypeScript exige las dos.
 * Los componentes no leen este objeto directamente: usan getUserData(locale).
 */

/** Marca de fecha de fin para el empleo actual. */
export const PRESENT = "present";

interface ExperienceSource {
  company: Localized<string> | string;
  position: Localized<string> | string;
  startDate: string; // Formato: "YYYY-MM" o "YYYY"
  endDate: string | typeof PRESENT;
  description: Localized<string>;
  /** Logros concretos (idealmente cuantificados). Máximo 4 para no alargar la línea de tiempo. */
  highlights?: Localized<string[]>;
  technologies?: string[];
  location?: Localized<string>;
}

interface ProjectGalleryImageSource {
  /** Archivo en src/assets/projects */
  file: string;
  alt: Localized<string>;
}

interface ProjectSource {
  name: string;
  description: Localized<string>;
  link?: string;
  github?: string;
  technologies: string[];
  language?: string;
  gallery?: ProjectGalleryImageSource[];
}

interface UserDataSource {
  brandName: string;
  name: string;
  role: Localized<string>;
  heroSummary: Localized<string>;
  heroEyebrow: Localized<string>;
  yearsExperience: number;
  heroHighlights: Localized<string[]>;
  location: Localized<string>;
  /** Correo de contacto público (el mismo que figura en el CV). */
  email: string;
  linkedIn: string;
  github: string;
  /** Ruta pública al CV de cada idioma, dentro de public/. */
  cvPath: Localized<string>;
  technologies: string[];
  experience: ExperienceSource[];
  projects: ProjectSource[];
}

const LOCATION_TRUJILLO: Localized<string> = { es: "Trujillo, Perú", en: "Trujillo, Peru" };
const LOCATION_REMOTE: Localized<string> = { es: "Remoto", en: "Remote" };

const source: UserDataSource = {
  brandName: "IvamDEV",
  name: "Iván Aguilar",
  role: {
    es: "Líder Técnico · Full Stack Developer",
    en: "Technical Lead · Full Stack Developer",
  },
  cvPath: {
    es: "/cv-ivan-aguilar.pdf",
    en: "/cv-ivan-aguilar-en.pdf",
  },
  heroSummary: {
    es: "Ingeniero Informático con más de 9 años como desarrollador full stack, con tecnologías como .NET, Laravel, React y Angular, y más de 4 liderando producto y equipos. Lideré técnicamente BUPLAT hasta sus versiones SaaS y PaaS, construyo APIs, microservicios y serverless en GCP y AWS con CI/CD en Azure DevOps, y diseño agentes de IA que agilizan la entrega.",
    en: "Computer Engineer with 9+ years as a full stack developer, working with technologies such as .NET, Laravel, React and Angular, and 4+ years leading products and teams. I led BUPLAT technically through its SaaS and PaaS editions, build APIs, microservices and serverless solutions on GCP and AWS with CI/CD in Azure DevOps, and design AI agents that speed up delivery.",
  },
  heroEyebrow: {
    es: "Bienvenido a mi portafolio",
    en: "Welcome to my portfolio",
  },
  yearsExperience: 9,
  heroHighlights: {
    es: [".NET", "Laravel", "React", "Angular", "GCP · AWS", "Azure DevOps", "IA"],
    en: [".NET", "Laravel", "React", "Angular", "GCP · AWS", "Azure DevOps", "AI"],
  },
  location: {
    es: "Trujillo - Perú",
    en: "Trujillo, Peru",
  },
  email: "ivan.am2694@gmail.com",
  linkedIn: "https://www.linkedin.com/in/ivan-aguilar-814771107",
  github: "https://github.com/IvanAM2694",
  technologies: [
    "C#",
    ".NET",
    "TypeScript",
    "React",
    "Next.js",
    "Angular",
    "Astro",
    "PHP",
    "Laravel",
    "PostgreSQL",
    "SQL Server",
    "Google Cloud",
    "AWS",
    "Azure",
    "Azure DevOps",
    "Kubernetes",
    "Cypress",
    "Claude",
  ],
  experience: [
    {
      company: { es: "Experis Perú", en: "Experis Peru" },
      position: "Full Stack Developer",
      startDate: "2024-10",
      endDate: PRESENT,
      description: {
        es: "Desarrollo full stack para Real Plaza (retail) con .NET 8 y React: APIs REST, microservicios y soluciones serverless en GCP y AWS, con CI/CD en Azure DevOps. Asumí de forma interina el liderazgo técnico del equipo bajo Scrum y Kanban.",
        en: "Full stack development for Real Plaza (retail) with .NET 8 and React: REST APIs, microservices and serverless solutions on GCP and AWS, with CI/CD in Azure DevOps. Served as interim technical lead of the team under Scrum and Kanban.",
      },
      highlights: {
        es: [
          "Automatización de la emisión de facturas: reducción del 65% del tiempo de emisión, dentro de un módulo de facturación completo (liquidaciones, facturas, boletas y notas de crédito y débito).",
          "Liderazgo técnico interino: refinamiento funcional con el Product Owner, refinamiento técnico, estimación de historias y modelamiento de datos en PostgreSQL y SQL Server.",
          "Arquitectura por capas, CQRS, patrón BFF y Dapper; serverless con Cloud Run functions y Pub/Sub en GCP, y funciones Lambda en C# activadas por eventos de S3 para facturación y procesamiento masivo del registro de unidades, con API Gateway, DynamoDB, EC2 y CloudWatch en AWS.",
          "IA aplicada: agentes y skills reutilizables por el equipo que agilizan la entrega; pipelines YAML con xUnit y pruebas E2E con Cypress (POM y Gherkin).",
        ],
        en: [
          "Automated invoice issuance, reducing issuance time by 65%, within an end-to-end billing module (settlements, invoices, sales receipts, and credit and debit notes).",
          "Interim technical leadership: functional refinement with the Product Owner, technical refinement, user story estimation, and data modeling in PostgreSQL and SQL Server.",
          "Layered architecture, CQRS, the BFF pattern and Dapper; serverless with Cloud Run functions and Pub/Sub on GCP, and event-driven C# Lambda functions triggered by S3 events for billing and bulk processing of the retail unit registry, using API Gateway, DynamoDB, EC2 and CloudWatch on AWS.",
          "Applied AI: reusable agents and skills adopted by the team to speed up delivery; YAML pipelines with xUnit and E2E testing with Cypress (POM and Gherkin).",
        ],
      },
      technologies: [
        "C#",
        ".NET 8",
        "React",
        "GCP",
        "AWS",
        "Dapper",
        "PostgreSQL",
        "SQL Server",
        "Azure DevOps",
        "xUnit",
        "Cypress",
      ],
      location: LOCATION_REMOTE,
    },
    {
      company: "Wedox",
      position: "Product Technical Lead / Development Integration Lead",
      startDate: "2021-05",
      endDate: "2024-09",
      description: {
        es: "Liderazgo técnico de BUPLAT, la plataforma BPMS producto de Wedox, y de su equipo bajo Scrum y Kanban: arquitectura, estimación, backlog y asignación de tareas según las fortalezas de cada integrante.",
        en: "Technical lead of BUPLAT, Wedox's BPMS platform, and of its team under Scrum and Kanban: architecture, estimation, backlog and task assignment based on each team member's strengths.",
      },
      highlights: {
        es: [
          "Liberación de las versiones SaaS (más de 200 nuevos clientes en su primer trimestre) y PaaS (clientes corporativos como Asofarma).",
          "APIs RESTful y microservicios con .NET 8 y .NET Framework que mejoraron la capacidad de respuesta y la disponibilidad.",
          "Pipelines CI/CD en YAML con Azure DevOps, releases y despliegues en Kubernetes; funciones AWS Lambda en C# e instancias EC2.",
          "Negociación del alcance ante cambios de requerimientos y resolución de desacuerdos técnicos priorizando el negocio.",
        ],
        en: [
          "Released the SaaS edition (200+ new clients in its first quarter) and the PaaS edition (enterprise clients such as Asofarma).",
          "RESTful APIs and microservices with .NET 8 and .NET Framework that improved responsiveness and availability.",
          "YAML CI/CD pipelines in Azure DevOps, releases and Kubernetes deployments; C# AWS Lambda functions and EC2 instances.",
          "Negotiated scope when requirements changed and resolved technical disagreements by prioritizing business needs.",
        ],
      },
      technologies: [
        "C#",
        ".NET 8",
        ".NET Framework",
        "Next.js",
        "OpenUI5",
        "SQL Server",
        "AWS",
        "Azure",
        "Kubernetes",
        "Azure DevOps",
        "Jira",
      ],
      location: LOCATION_REMOTE,
    },
    {
      company: "WES",
      position: "BPM Developer",
      startDate: "2021-03",
      endDate: "2021-05",
      description: {
        es: "Procesos BPM en Bizagi para SC Johnson y empaquetados en C#, liberados para la sucursal de China. Jornada parcial.",
        en: "BPM processes in Bizagi for SC Johnson and components packaged in C#, released for the China branch. Part-time.",
      },
      technologies: ["Bizagi", "BPMN", "C#", ".NET"],
      location: LOCATION_TRUJILLO,
    },
    {
      company: "iDO Consulting",
      position: { es: "Analista de Soporte y Desarrollo", en: "Support and Development Analyst" },
      startDate: "2020-01",
      endDate: "2021-03",
      description: {
        es: "Liberación del primer prototipo de BUPLAT, producto que luego lideré técnicamente en Wedox, y soporte SAP para clientes en México.",
        en: "Released the first BUPLAT prototype, the product I later led technically at Wedox, and provided SAP support for clients in Mexico.",
      },
      highlights: {
        es: [
          "Prototipo de BUPLAT con C#, .NET Framework, OpenUI5 y SQL Server.",
          "Soporte SAP PI/PO, ECC y CRM; Datos Maestros con Farmacias San Pablo.",
        ],
        en: [
          "BUPLAT prototype with C#, .NET Framework, OpenUI5 and SQL Server.",
          "SAP PI/PO, ECC and CRM support; master data for Farmacias San Pablo.",
        ],
      },
      technologies: ["C#", ".NET Framework", "OpenUI5", "SQL Server", "SAP"],
      location: LOCATION_TRUJILLO,
    },
    {
      company: { es: "Segurindustria Perú", en: "Segurindustria Peru" },
      position: { es: "Analista de Sistemas", en: "Systems Analyst" },
      startDate: "2018-07",
      endDate: "2019-12",
      description: {
        es: "Liberación y mantenimiento del Sistema de Gestión Web y de dashboards en Power BI.",
        en: "Released and maintained the Web Management System and Power BI dashboards.",
      },
      highlights: {
        es: [
          "Reducción del 80% en los tiempos de solicitud y liquidación de viáticos.",
          "Reducción del 68% en el proceso de órdenes de compra y aprobación de pedidos.",
        ],
        en: [
          "Reduced travel expense request and settlement times by 80%.",
          "Reduced the purchase order and order approval process time by 68%.",
        ],
      },
      technologies: ["ASP.NET MVC 5", "C#", "IBM DB2", "SQL Server", "Power BI"],
      location: LOCATION_TRUJILLO,
    },
    {
      company: "Pyrus Studio S.A.C.",
      position: { es: "Desarrollador Web", en: "Web Developer" },
      startDate: "2017-06",
      endDate: "2018-07",
      description: {
        es: "ERP de gestión universitaria y modelado de bases de datos para distintos sitios web.",
        en: "University management ERP and database design for several websites.",
      },
      technologies: ["PHP", "Laravel", "MySQL"],
      location: LOCATION_TRUJILLO,
    },
  ],
  projects: [
    {
      name: "VetERP",
      description: {
        es: "Sistema de gestión para consultorio veterinario.",
        en: "Management system for a veterinary clinic.",
      },
      technologies: ["Laravel 12", "React", "TypeScript", "PostgreSQL", "TailwindCSS", "GitHub Actions"],
      language: "PHP",
      gallery: [
        {
          file: "veterp-inicio.webp",
          alt: {
            es: "Panel de control de VetERP, con acciones rápidas y el resumen del día.",
            en: "VetERP dashboard, with quick actions and the day's summary.",
          },
        },
        {
          file: "veterp-pacientes.webp",
          alt: {
            es: "Listado de pacientes de VetERP, con especie, raza y propietario.",
            en: "VetERP patient list, with species, breed and owner.",
          },
        },
        {
          file: "veterp-citas.webp",
          alt: {
            es: "Agenda de citas de VetERP en vista de calendario.",
            en: "VetERP appointment schedule in calendar view.",
          },
        },
        {
          file: "veterp-historias.webp",
          alt: {
            es: "Historias clínicas de VetERP, con código, paciente y fecha de admisión.",
            en: "VetERP medical records, with code, patient and admission date.",
          },
        },
        {
          file: "veterp-atenciones.webp",
          alt: {
            es: "Cola de atenciones veterinarias de VetERP, filtrada por fecha y estado.",
            en: "VetERP veterinary care queue, filtered by date and status.",
          },
        },
        {
          file: "veterp-veterinarios.webp",
          alt: {
            es: "Maestro de veterinarios de VetERP, con colegiatura y especialidad.",
            en: "VetERP veterinarian registry, with license number and specialty.",
          },
        },
        {
          file: "veterp-spa.webp",
          alt: {
            es: "Servicios de spa de VetERP: baño, corte y desmotado.",
            en: "VetERP spa services: bathing, haircut and dematting.",
          },
        },
        {
          file: "veterp-examenes.webp",
          alt: {
            es: "Catálogo de exámenes médicos de VetERP.",
            en: "VetERP medical test catalog.",
          },
        },
        {
          file: "veterp-especies.webp",
          alt: {
            es: "Especies atendidas en VetERP, con abreviatura y correlativo.",
            en: "Species treated in VetERP, with abbreviation and sequence number.",
          },
        },
        {
          file: "veterp-configuracion.webp",
          alt: {
            es: "Configuración general del consultorio en VetERP: identidad, colores y logo.",
            en: "VetERP general clinic settings: identity, colors and logo.",
          },
        },
      ],
    },
    {
      name: "RetailTour3D",
      description: {
        es: "Demo para comercializar espacios publicitarios en tiendas: recorridos en 3D y video 360, ficha de cada espacio con medidas y precio, prueba del diseño del anunciante y consulta por WhatsApp.",
        en: "Demo for selling in-store advertising spaces: 3D and 360 video tours, a detail sheet for each space with dimensions and price, advertiser artwork previews and WhatsApp inquiries.",
      },
      link: "https://retailtour3d.ivamlabs.com",
      technologies: ["Astro", "React", "TypeScript", "Three.js", "React Three Fiber", "Leaflet", "Bun"],
      language: "TypeScript",
      gallery: [
        {
          file: "retailtour3d-mapa.webp",
          alt: {
            es: "Portada de RetailTour3D, con un mapa de Lima y tres tiendas demo con su área, visitas al mes y espacios disponibles.",
            en: "RetailTour3D home page, with a map of Lima and three demo stores showing their area, monthly visits and available spaces.",
          },
        },
        {
          file: "retailtour3d-vista-general.webp",
          alt: {
            es: "Vista general en 3D de la tienda demo Miraflores, con sus 12 espacios publicitarios etiquetados, la lista de espacios y un minimapa de disponibilidad.",
            en: "3D overview of the Miraflores demo store, with its 12 advertising spaces labeled, the list of spaces and an availability minimap.",
          },
        },
        {
          file: "retailtour3d-ficha-espacio.webp",
          alt: {
            es: "Ficha de la cabecera de góndola A-04, en estado reservado: medidas, material, precio referencial mensual y botón para consultar por WhatsApp.",
            en: "Details for gondola end cap A-04, marked as reserved: dimensions, material, reference monthly price and a button to inquire via WhatsApp.",
          },
        },
        {
          file: "retailtour3d-recorrido-guiado.webp",
          alt: {
            es: "Recorrido guiado en la parada Cajas, con una barra para moverse entre la entrada, los pasillos y otras zonas de la tienda.",
            en: "Guided tour at the checkout stop, with a bar to move between the entrance, the aisles and other areas of the store.",
          },
        },
        {
          file: "retailtour3d-simular-marca.webp",
          alt: {
            es: "Cuadro A-02 con una marca de ejemplo aplicada y la opción de subir un diseño propio para probarlo en el espacio.",
            en: "Wall frame A-02 showing a sample brand, with the option to upload your own artwork and preview it in the space.",
          },
        },
        {
          file: "retailtour3d-video-360.webp",
          alt: {
            es: "Recorrido en video 360 de la tienda demo San Isidro, con espacios marcados sobre el video y la lista que indica el minuto en que aparece cada uno.",
            en: "360 video tour of the San Isidro demo store, with spaces marked on the video and a list showing the timestamp where each one appears.",
          },
        },
      ],
    },
    {
      name: "Peru Ancestral",
      description: {
        es: "Plataforma de turismo ancestral en Perú con reserva de tours y hoteles e integración de pagos IzyPay.",
        en: "Ancestral tourism platform in Peru with tour and hotel booking and IzyPay payment integration.",
      },
      technologies: ["Laravel 11", "React", "TypeScript", "TailwindCSS", "IzyPay"],
      language: "PHP",
    },
    {
      name: "Centro Neurológico Integral",
      description: {
        es: "Sitio web del centro médico en Magdalena del Mar: especialidades, procedimientos y equipo.",
        en: "Website for a medical center in Magdalena del Mar, Lima: specialties, procedures and medical team.",
      },
      link: "https://centroneurologicointegral.com/",
      technologies: ["Astro"],
      language: "Astro",
      gallery: [
        {
          file: "cni-inicio.webp",
          alt: {
            es: "Inicio del Centro Neurológico Integral, con el mensaje de especialistas en neurología para niños y adultos.",
            en: "Centro Neurológico Integral home page, presenting its neurology specialists for children and adults.",
          },
        },
        {
          file: "cni-nosotros.webp",
          alt: {
            es: "Sección institucional: experiencia clínica e innovación tecnológica en Magdalena.",
            en: "About section: clinical experience and technological innovation in Magdalena.",
          },
        },
        {
          file: "cni-especialidades.webp",
          alt: {
            es: "Especialidades del centro: neurología, neuropediatría, cardiología, medicina física, psicología y psiquiatría.",
            en: "The center's specialties: neurology, pediatric neurology, cardiology, physical medicine, psychology and psychiatry.",
          },
        },
        {
          file: "cni-procedimientos.webp",
          alt: {
            es: "Procedimientos del centro y formulario para reservar una consulta.",
            en: "The center's procedures and a form to book a consultation.",
          },
        },
        {
          file: "cni-doctores.webp",
          alt: {
            es: "Equipo médico del inicio: neurólogos con opción de reservar cita.",
            en: "Medical team on the home page: neurologists with the option to book an appointment.",
          },
        },
        {
          file: "cni-blog.webp",
          alt: {
            es: "Bloque de enfermedades neurológicas: ACV, demencia por Alzheimer y migraña.",
            en: "Neurological conditions section: stroke, Alzheimer's dementia and migraine.",
          },
        },
        {
          file: "cni-neurologia.webp",
          alt: {
            es: "Página de neurología: clínica neurológica especializada en Lima.",
            en: "Neurology page: specialized neurology clinic in Lima.",
          },
        },
        {
          file: "cni-neurologia-servicios.webp",
          alt: {
            es: "Exámenes diagnósticos de neurología: electromiografía, electroencefalograma y potenciales evocados.",
            en: "Neurology diagnostic tests: electromyography, electroencephalography and evoked potentials.",
          },
        },
        {
          file: "cni-neurologia-equipo.webp",
          alt: {
            es: "Staff médico de neurología, con colegiatura y botón para reservar cita.",
            en: "Neurology medical staff, with license numbers and a button to book an appointment.",
          },
        },
        {
          file: "cni-neuropediatria.webp",
          alt: {
            es: "Página de neuropediatría: diagnóstico y tratamiento en neurología pediátrica.",
            en: "Pediatric neurology page: diagnosis and treatment of neurological conditions in children.",
          },
        },
      ],
    },
  ],
};

/* Shapes the components consume: the same content, resolved to one locale. */

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights?: string[];
  technologies?: string[];
  location?: string;
}

export interface ProjectGalleryImage {
  file: string;
  alt: string;
}

export interface Project {
  name: string;
  description: string;
  link?: string;
  github?: string;
  technologies: string[];
  language?: string;
  gallery?: ProjectGalleryImage[];
}

export interface UserData {
  brandName: string;
  name: string;
  role: string;
  heroSummary: string;
  heroEyebrow: string;
  yearsExperience: number;
  heroHighlights: string[];
  location: string;
  email: string;
  linkedIn: string;
  github: string;
  cvPath: string;
  technologies: string[];
  experience: Experience[];
  projects: Project[];
}

function pick<T>(value: Localized<T> | T, locale: Locale): T {
  return typeof value === "object" && value !== null && !Array.isArray(value) && locale in value
    ? (value as Localized<T>)[locale]
    : (value as T);
}

export function getUserData(locale: Locale): UserData {
  return {
    ...source,
    role: source.role[locale],
    heroSummary: source.heroSummary[locale],
    heroEyebrow: source.heroEyebrow[locale],
    heroHighlights: source.heroHighlights[locale],
    location: source.location[locale],
    cvPath: source.cvPath[locale],
    experience: source.experience.map((exp) => ({
      ...exp,
      company: pick(exp.company, locale),
      position: pick(exp.position, locale),
      description: exp.description[locale],
      highlights: exp.highlights?.[locale],
      location: exp.location?.[locale],
    })),
    projects: source.projects.map((project) => ({
      ...project,
      description: project.description[locale],
      gallery: project.gallery?.map((image) => ({ ...image, alt: image.alt[locale] })),
    })),
  };
}
