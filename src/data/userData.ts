export interface Experience {
  company: string;
  position: string;
  startDate: string; // Formato: "YYYY-MM" o "YYYY"
  endDate: string | "Presente"; // "Presente" para trabajos actuales
  description: string;
  /** Logros concretos (idealmente cuantificados). Máximo 4 para no alargar la línea de tiempo. */
  highlights?: string[];
  technologies?: string[];
  location?: string;
}

export interface ProjectGalleryImage {
  /** Archivo en src/assets/projects */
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
  bio: string;
  heroSummary: string;
  heroEyebrow: string;
  yearsExperience: number;
  heroHighlights: string[];
  location: string;
  linkedIn: string;
  github: string;
  /** Ruta pública al CV. Colocar el archivo en public/cv-ivan-aguilar.pdf */
  cvPath: string;
  technologies: string[];
  experience: Experience[];
  projects: Project[];
}

export const userData: UserData = {
  brandName: "IvamDEV",
  name: "Iván Aguilar",
  role: "Software Engineer",
  cvPath: "/cv-ivan-aguilar.pdf",
  bio:
    "Soy un Ingeniero Informático que disfruta transformar ideas en soluciones que ayuden a las personas.\n" +
    "En estos más de 7 años, la tecnología ha sido mi lenguaje y el liderazgo mi forma de servir: escuchar, guiar y construir junto a mi equipo.\n" +
    "Sigo buscando proyectos donde pueda aportar mi experiencia, pero también seguir aprendiendo, creciendo y dejando una huella positiva en quienes trabajan conmigo.",
  heroSummary:
    "Ingeniero Informático con más de 7 años transformando ideas en soluciones útiles con .NET, React y Azure. Combino liderazgo técnico — escuchar, guiar y construir en equipo — con productos que escalan.",
  heroEyebrow: "Bienvenido a mi portafolio",
  yearsExperience: 7,
  heroHighlights: [".NET", "React", "Azure", "PostgreSQL"],
  location: "Trujillo - Perú",
  linkedIn: "https://www.linkedin.com/in/ivan-hernan-aguilar-marinos-814771107",
  github: "https://github.com/IvanAM2694",
  technologies: [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "C#",
    ".NET",
    "PHP",
    "Laravel",
    "Astro",
    "TailwindCSS",
    "PostgreSQL",
    "SQL Server",
    "Azure",
    "Git",
  ],
  experience: [
    {
      company: "Experis Perú",
      position: "Full Stack Developer",
      startDate: "2024-10",
      endDate: "Presente",
      description:
        "Desarrollo full stack para Real Plaza (retail) con .NET 8 y React: APIs REST, microservicios y soluciones serverless en GCP y AWS, con CI/CD en Azure DevOps. Asumí de forma interina el liderazgo técnico del equipo bajo Scrum y Kanban.",
      highlights: [
        "Automatización de la emisión de facturas: reducción del 65% del tiempo de emisión, dentro de un módulo de facturación completo (liquidaciones, facturas, boletas y notas de crédito y débito).",
        "Liderazgo técnico interino: refinamiento funcional con el Product Owner, refinamiento técnico, estimación de historias y modelamiento de datos en PostgreSQL y SQL Server.",
        "Arquitectura por capas, CQRS, patrón BFF y Dapper; serverless con Cloud Run functions y Pub/Sub en GCP, y Lambda en C# sobre eventos de S3 y CloudWatch en AWS.",
        "IA aplicada: agentes y skills reutilizables por el equipo que agilizan la entrega; pipelines YAML con xUnit y pruebas E2E con Cypress (POM y Gherkin).",
      ],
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
      location: "Remoto",
    },
    {
      company: "Wedox",
      position: "Product Technical Lead / Development Integration Lead",
      startDate: "2021-05",
      endDate: "2024-09",
      description:
        "Liderazgo técnico de BUPLAT, la plataforma BPMS producto de Wedox, y de su equipo bajo Scrum y Kanban: arquitectura, estimación, backlog y asignación de tareas según las fortalezas de cada integrante.",
      highlights: [
        "Liberación de las versiones SaaS (más de 200 nuevos clientes en su primer trimestre) y PaaS (clientes corporativos como Asofarma).",
        "APIs RESTful y microservicios con .NET 8 y .NET Framework que mejoraron la capacidad de respuesta y la disponibilidad.",
        "Pipelines CI/CD en YAML con Azure DevOps, releases y despliegues en Kubernetes; funciones AWS Lambda en C# e instancias EC2.",
        "Negociación del alcance ante cambios de requerimientos y resolución de desacuerdos técnicos priorizando el negocio.",
      ],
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
      location: "Remoto",
    },
    {
      company: "WES",
      position: "BPM Developer",
      startDate: "2021-03",
      endDate: "2021-05",
      description:
        "Procesos BPM en Bizagi para SC Johnson y empaquetados en C#, liberados para la sucursal de China. Jornada parcial.",
      technologies: ["Bizagi", "BPMN", "C#", ".NET"],
      location: "Trujillo, Perú",
    },
    {
      company: "iDO Consulting",
      position: "Analista de Soporte y Desarrollo",
      startDate: "2020-01",
      endDate: "2021-03",
      description:
        "Liberación del primer prototipo de BUPLAT, producto que luego lideré técnicamente en Wedox, y soporte SAP para clientes en México.",
      highlights: [
        "Prototipo de BUPLAT con C#, .NET Framework, OpenUI5 y SQL Server.",
        "Soporte SAP PI/PO, ECC y CRM; Datos Maestros con Farmacias San Pablo.",
      ],
      technologies: ["C#", ".NET Framework", "OpenUI5", "SQL Server", "SAP"],
      location: "Trujillo, Perú",
    },
    {
      company: "Segurindustria Perú",
      position: "Analista de Sistemas",
      startDate: "2018-07",
      endDate: "2019-12",
      description:
        "Liberación y mantenimiento del Sistema de Gestión Web y de dashboards en Power BI.",
      highlights: [
        "Reducción del 80% en los tiempos de solicitud y liquidación de viáticos.",
        "Reducción del 68% en el proceso de órdenes de compra y aprobación de pedidos.",
      ],
      technologies: ["ASP.NET MVC 5", "C#", "IBM DB2", "SQL Server", "Power BI"],
      location: "Trujillo, Perú",
    },
    {
      company: "Pyrus Studio S.A.C.",
      position: "Desarrollador Web",
      startDate: "2017-06",
      endDate: "2018-07",
      description:
        "ERP de gestión universitaria y modelado de bases de datos para distintos sitios web.",
      technologies: ["PHP", "Laravel", "MySQL"],
      location: "Trujillo, Perú",
    },
  ],
  projects: [
    {
      name: "VetERP",
      description: "Sistema de gestión para consultorio veterinario.",
      technologies: ["PHP", "Laravel", "React", "TailwindCSS", "TypeScript"],
      language: "PHP",
      gallery: [
        {
          file: "veterp-inicio.webp",
          alt: "Panel de control de VetERP, con acciones rápidas y el resumen del día.",
        },
        {
          file: "veterp-pacientes.webp",
          alt: "Listado de pacientes de VetERP, con especie, raza y propietario.",
        },
        {
          file: "veterp-citas.webp",
          alt: "Agenda de citas de VetERP en vista de calendario.",
        },
        {
          file: "veterp-historias.webp",
          alt: "Historias clínicas de VetERP, con código, paciente y fecha de admisión.",
        },
        {
          file: "veterp-atenciones.webp",
          alt: "Cola de atenciones veterinarias de VetERP, filtrada por fecha y estado.",
        },
        {
          file: "veterp-veterinarios.webp",
          alt: "Maestro de veterinarios de VetERP, con colegiatura y especialidad.",
        },
        {
          file: "veterp-spa.webp",
          alt: "Servicios de spa de VetERP: baño, corte y desmotado.",
        },
        {
          file: "veterp-examenes.webp",
          alt: "Catálogo de exámenes médicos de VetERP.",
        },
        {
          file: "veterp-especies.webp",
          alt: "Especies atendidas en VetERP, con abreviatura y correlativo.",
        },
        {
          file: "veterp-configuracion.webp",
          alt: "Configuración general del consultorio en VetERP: identidad, colores y logo.",
        },
      ],
    },
    {
      name: "Peru Ancestral",
      description:
        "Plataforma de turismo ancestral en Perú con reserva de tours y hoteles e integración de pagos IzyPay.",
      technologies: ["PHP", "Laravel", "React", "TailwindCSS", "TypeScript"],
      language: "PHP",
    },
    {
      name: "Centro Neurológico Integral",
      description:
        "Sitio web del centro médico en Magdalena del Mar: especialidades, procedimientos y equipo.",
      link: "https://centroneurologicointegral.com/",
      technologies: ["Astro"],
      language: "Astro",
      gallery: [
        {
          file: "cni-inicio.webp",
          alt: "Inicio del Centro Neurológico Integral, con el mensaje de especialistas en neurología para niños y adultos.",
        },
        {
          file: "cni-nosotros.webp",
          alt: "Sección institucional: experiencia clínica e innovación tecnológica en Magdalena.",
        },
        {
          file: "cni-especialidades.webp",
          alt: "Especialidades del centro: neurología, neuropediatría, cardiología, medicina física, psicología y psiquiatría.",
        },
        {
          file: "cni-procedimientos.webp",
          alt: "Procedimientos del centro y formulario para reservar una consulta.",
        },
        {
          file: "cni-doctores.webp",
          alt: "Equipo médico del inicio: neurólogos con opción de reservar cita.",
        },
        {
          file: "cni-blog.webp",
          alt: "Bloque de enfermedades neurológicas: ACV, demencia por Alzheimer y migraña.",
        },
        {
          file: "cni-neurologia.webp",
          alt: "Página de neurología: clínica neurológica especializada en Lima.",
        },
        {
          file: "cni-neurologia-servicios.webp",
          alt: "Exámenes diagnósticos de neurología: electromiografía, electroencefalograma y potenciales evocados.",
        },
        {
          file: "cni-neurologia-equipo.webp",
          alt: "Staff médico de neurología, con colegiatura y botón para reservar cita.",
        },
        {
          file: "cni-neuropediatria.webp",
          alt: "Página de neuropediatría: diagnóstico y tratamiento en neurología pediátrica.",
        },
      ],
    },
  ],
};
