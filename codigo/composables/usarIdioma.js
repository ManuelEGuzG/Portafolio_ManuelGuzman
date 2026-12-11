import { useSyncExternalStore } from 'react'

const traducciones = {
  es: {
    section: 'Sec.',
    nav: { home: 'Inicio', backHome: 'Volver al inicio', projects: 'Proyectos', profile: 'Perfil', generalProfile: 'Perfil general', skills: 'Habilidades', education: 'Formación', contact: 'Contacto', open: 'Abrir menú', close: 'Cerrar menú' },
    back: 'Volver al portafolio',
    hero: {
      label: 'Desarrollo de software · Datos · Sistemas',
      downloadCv: 'Descargar CV',
      viewProjects: 'VER PROYECTOS',
      layers: ['Infraestructura', 'Base de Datos', 'Backend', 'Frontend'],
      direction: 'Del análisis a la implementación'
    },
    projects: {
      section: 'Proyectos destacados',
      intro: 'Una selección de proyectos académicos y personales en los que participé desde la planificación y el diseño hasta la implementación, combinando desarrollo web y móvil, bases de datos, redes e integración de IA.',
      found: '{count} proyecto(s) encontrado(s)',
      none: 'No hay proyectos que coincidan con ese filtro.',
      case: 'Ver caso completo',
      moreInfo: 'Ver más información',
      keyTechnologies: 'Tecnologías clave',
      preview: 'Vista previa de {title}',
      academic: 'Académico',
      client: 'Cliente real',
      personal: 'Personal'
    },
    filters: { title: 'Filtrar', category: 'Categoría', technology: 'Tecnología', all: 'Todos', clear: 'Limpiar filtros' },
    about: {
      title: 'Sobre mí y perfil técnico',
      description: 'Mi formación en Informática Empresarial me permite abordar proyectos desde varias perspectivas: análisis, planificación y diagramación; desarrollo full-stack; administración de bases de datos y redes. He aplicado este enfoque en proyectos académicos y personales, participando en distintas etapas desde el diseño hasta la implementación. Ahora busco una primera oportunidad profesional donde pueda aportar al equipo y seguir creciendo.',
      skills: ['Lenguajes', 'Bases de datos', 'Frameworks / APIs', 'Herramientas'],
      education: 'Formación académica',
      studies: [
        'Bachillerato en Informática Empresarial',
        'Bachiller en Educación Media — Sección Francés Avanzado',
        'Técnico en Guía Naturalista',
        'Curso de Alfabetización de Seguridad Digital',
        'Curso de Servicio al Cliente'
      ]
    },
    generalProfile: {
      label: 'Más allá de TI',
      title: 'Perfil general',
      intro: 'Mi experiencia fuera del ámbito tecnológico combina la práctica musical, los trabajos de construcción y el dibujo, junto con conocimientos básicos de instalaciones eléctricas residenciales. Son habilidades que he desarrollado en actividades académicas y en tareas prácticas.',
      knowledgeTitle: 'Habilidades y experiencia práctica',
      knowledge: [
        {
          title: 'Música',
          description: 'Toco varios instrumentos y he desarrollado esta práctica participando en actividades de la iglesia y académicas.',
          details: ['Piano', 'Bajo', 'Guitarra', 'Batería', 'Ukelele']
        },
        {
          title: 'Instalaciones eléctricas residenciales',
          description: 'Conocimientos básicos de circuitos eléctricos para una vivienda y de conexiones domésticas.',
          details: ['Tomacorrientes', 'Bombillos', 'Uniones eléctricas']
        },
        {
          title: 'Construcción y obra gris',
          description: 'Experiencia práctica en distintas tareas de construcción y acabado de espacios.',
          details: ['Colocación de cerámica', 'Pisos', 'Repello', 'Pintura de paredes']
        },
        {
          title: 'Dibujo artístico',
          description: 'Realizo dibujos a lápiz en blanco y negro, principalmente de paisajes.',
          details: ['Lápiz', 'Blanco y negro', 'Paisajes']
        }
      ],
      licensesTitle: 'Licencias de conducir',
      carLicense: 'Automóvil · B1',
      motorcycleLicense: 'Motocicleta · A2'
    },
    contact: {
      title: 'Busco mi próxima<br> oportunidad profesional.',
      description: 'Busco mi primera oportunidad profesional en desarrollo full-stack, administración de bases de datos, redes o gestión de proyectos. También me interesan la automatización y la integración de herramientas de IA. Si mi perfil encaja con una vacante de tu equipo, conversemos.'
    },
    detail: {
      description: 'Descripción',
      demo: 'Demostración',
      viewDemo: 'Ver demo',
      noDemo: 'Este proyecto no cuenta con una demo pública.',
      documents: 'Documentos',
      gallery: 'Galería de capturas ({count})',
      screenshot: 'Captura {number}',
      enlarge: 'Ampliar',
      closePreview: 'Cerrar vista previa',
      enlarged: 'Vista ampliada',
      previousImage: 'Foto anterior',
      nextImage: 'Siguiente foto',
      scrollHint: 'Desliza para explorar',
      notFound: 'Proyecto no encontrado',
      missingProject: 'El proyecto que buscas no existe o fue movido.'
    },
    notFound: {
      title: 'Página no encontrada',
      description: 'La ruta a la que intentas acceder no existe.'
    },
    footer: 'Diseñado y desarrollado por Manuel Guzmán · React + Vite',
    logos: 'Tecnologías utilizadas',
    technologies: { virtualMachines: 'Máquinas virtuales' }
  },
  en: {
    section: 'Sec.',
    nav: { home: 'Home', backHome: 'Back to home', projects: 'Projects', profile: 'Profile', generalProfile: 'General profile', skills: 'Skills', education: 'Education', contact: 'Contact', open: 'Open menu', close: 'Close menu' },
    back: 'Back to portfolio',
    hero: {
      label: 'Software development · Data · Systems',
      downloadCv: 'Download résumé',
      viewProjects: 'VIEW PROJECTS',
      layers: ['Infrastructure', 'Database', 'Backend', 'Frontend'],
      direction: 'From analysis to implementation'
    },
    projects: {
      section: 'Featured projects',
      intro: 'A selection of academic and personal projects where I contributed from planning and design through implementation, combining web and mobile development, databases, networking, and AI integration.',
      found: '{count} project(s) found',
      none: 'No projects match this filter.',
      case: 'View full case study',
      moreInfo: 'More information',
      keyTechnologies: 'Key technologies',
      preview: 'Preview of {title}',
      academic: 'Academic',
      client: 'Real client',
      personal: 'Personal',
      p1: {
        title: 'Sports Court Booking Platform',
        description: 'SPORTRA is a web and mobile platform that connects athletes with sports complexes and makes it easier to find and book courts. For this personal project, I contributed from planning and design through implementation. It brings venue search, availability checks, and booking requests together, while giving each complex tools to manage its facilities and schedules.'
      },
      p2: {
        title: 'E-commerce Application for a Clothing Store',
        description: 'An academic e-commerce project for a clothing store, focused on sales and business operations. I worked on frontend and backend components, PostgreSQL data modeling, Web API integration, and configuring a database in a virtualized environment with remote connections between workstations.'
      },
      p3: {
        title: 'IP Telephony System Implementation',
        description: 'An academic IP telephony project set up in virtual machines. I contributed to planning and configuring the call server, managing settings with Webmin, and integrating clients to simulate calls between virtualized environments. The work applies networking, infrastructure, and service concepts.'
      },
      p4: {
        title: 'Management System for Small Businesses',
        description: 'NexusStore is a personal web application for inventory and sales management in small businesses. I contributed from planning through implementation of its inventory, sales, dashboard, and reporting modules. The Laravel backend, organized into controllers, services, and models, connects to a Vue frontend through an API. It also includes authentication, access control, and data separation by business; Git and Docker supported development.'
      },
      p5: {
        title: 'Cattle Weight Estimation System',
        description: 'An academic project to estimate cattle weight from images. I contributed to planning and building a solution that combines a Vue.js frontend, a Laravel backend connected through an API, a Python image-processing and AI estimation module, and an Android Studio app for field capture. Docker and Git were used during development.'
      },
      p6: {
        title: 'Costa Rica Multimedia Travel Guide',
        description: 'An academic project for exploring destinations in Costa Rica through images, audio, video, and structured data. I built the interactive web experience with native browser technologies—HTML5, CSS3, JavaScript ES6+, and Web Components.'
      },
      p7: {
        title: 'Digital Songbook',
        description: 'An academic multimedia web application built with Vue.js to manage and present the musical repertoire of Iglesia del Norte. It organizes songs and makes them available through a digital interface.'
      }
    },
    filters: { title: 'Filter', category: 'Category', technology: 'Technology', all: 'All', clear: 'Clear filters' },
    about: {
      title: 'About me & technical profile',
      description: 'My Business Informatics studies let me approach projects from several angles: analysis, planning, and diagramming; full-stack development; database administration; and networking. I have applied this approach in academic and personal projects, contributing at different stages from design through implementation. I’m now seeking my first professional opportunity where I can contribute to a team and keep growing.',
      skills: ['Languages', 'Databases', 'Frameworks / APIs', 'Tools'],
      education: 'Education',
      studies: [
        'Bachelor’s degree in Business Informatics',
        'Secondary Education Diploma — Advanced French Track',
        'Naturalist Guide Technician',
        'Digital Security Literacy Course',
        'Customer Service Course'
      ]
    },
    generalProfile: {
      label: 'Beyond IT',
      title: 'General profile',
      intro: 'My experience beyond technology combines music, construction work and drawing, along with basic knowledge of residential electrical installations. I have developed these skills through academic and church activities, as well as hands-on tasks.',
      knowledgeTitle: 'Practical skills and experience',
      knowledge: [
        {
          title: 'Music',
          description: 'I play several instruments and have developed this practice through church and academic activities.',
          details: ['Piano', 'Bass', 'Guitar', 'Drums', 'Ukulele']
        },
        {
          title: 'Residential electrical installations',
          description: 'Basic knowledge of household electrical circuits and residential connections.',
          details: ['Outlets', 'Light bulbs', 'Wire connections']
        },
        {
          title: 'Construction and masonry',
          description: 'Hands-on experience with different construction and space-finishing tasks.',
          details: ['Tile installation', 'Flooring', 'Plastering', 'Wall painting']
        },
        {
          title: 'Artistic drawing',
          description: 'I draw landscapes in pencil and black and white.',
          details: ['Pencil', 'Black and white', 'Landscapes']
        }
      ],
      licensesTitle: 'Driving licenses',
      carLicense: 'Car · B1',
      motorcycleLicense: 'Motorcycle · A2'
    },
    contact: {
      title: 'Seeking my next<br> professional opportunity.',
      description: 'I’m seeking my first professional opportunity in full-stack development, database administration, networking, or project management. I’m also interested in automation and integrating AI tools. If my profile fits an opening on your team, let’s talk.'
    },
    detail: {
      description: 'Description',
      demo: 'Demo',
      viewDemo: 'View demo',
      noDemo: 'This project does not have a public demo.',
      documents: 'Documents',
      gallery: 'Screenshot gallery ({count})',
      screenshot: 'Screenshot {number}',
      enlarge: 'Enlarge',
      closePreview: 'Close image preview',
      enlarged: 'Enlarged image',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      scrollHint: 'Scroll to explore',
      notFound: 'Project not found',
      missingProject: 'The project you are looking for does not exist or has been moved.'
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are trying to access does not exist.'
    },
    footer: 'Designed and developed by Manuel Guzmán · React + Vite',
    logos: 'Technologies used',
    technologies: { virtualMachines: 'Virtual machines' }
  },
  fr: {
    section: 'Section',
    nav: { home: 'Accueil', backHome: 'Retour à l’accueil', projects: 'Projets', profile: 'Profil', generalProfile: 'Profil général', skills: 'Compétences', education: 'Formation', contact: 'Contact', open: 'Ouvrir le menu', close: 'Fermer le menu' },
    back: 'Retour au portfolio',
    hero: {
      label: 'Développement logiciel · Données · Systèmes',
      downloadCv: 'Télécharger le CV',
      viewProjects: 'VOIR LES PROJETS',
      layers: ['Infrastructure', 'Base de données', 'Backend', 'Frontend'],
      direction: 'De l’analyse à la mise en œuvre'
    },
    projects: {
      section: 'Projets à la une',
      intro: 'Une sélection de projets académiques et personnels auxquels j’ai contribué de la planification et de la conception jusqu’à la mise en œuvre, en combinant développement web et mobile, bases de données, réseaux et intégration de l’IA.',
      found: '{count} projet(s) trouvé(s)',
      none: 'Aucun projet ne correspond à ce filtre.',
      case: 'Voir le projet complet',
      moreInfo: 'En savoir plus',
      keyTechnologies: 'Technologies clés',
      preview: 'Aperçu de {title}',
      academic: 'Académique',
      client: 'Client réel',
      personal: 'Personnel',
      p1: {
        title: 'Plateforme de réservation de terrains',
        description: 'SPORTRA est une plateforme web et mobile qui met en relation les sportifs et les complexes afin de faciliter la recherche et la réservation de terrains. Pour ce projet personnel, j’ai contribué de la planification et de la conception jusqu’à la mise en œuvre. La solution réunit la recherche d’installations, la consultation des disponibilités et la gestion des demandes, et aide chaque complexe à gérer ses espaces et ses horaires.'
      },
      p2: {
        title: 'Application e-commerce pour un magasin de vêtements',
        description: 'Projet académique de commerce en ligne pour un magasin de vêtements, axé sur la gestion des ventes et des opérations commerciales. J’ai participé au développement des composants frontend et backend, à la modélisation des données avec PostgreSQL, à l’intégration via une Web API et à la configuration d’une base de données dans un environnement virtualisé avec des connexions à distance entre postes.'
      },
      p3: {
        title: 'Mise en œuvre d’un système de téléphonie IP',
        description: 'Projet académique de téléphonie IP installé dans des machines virtuelles. J’ai participé à la planification et à la configuration du serveur d’appels, à la gestion des paramètres avec Webmin et à l’intégration de clients pour simuler des appels entre environnements virtualisés. Le projet met en pratique des notions de réseaux, d’infrastructure et de services.'
      },
      p4: {
        title: 'Gestion pour petites entreprises',
        description: 'NexusStore est une application web personnelle de gestion des stocks et des ventes pour les petits commerces. J’ai contribué de la planification à la mise en œuvre des modules d’inventaire, de ventes, de tableau de bord et de rapports. Le backend Laravel, organisé en contrôleurs, services et modèles, communique avec le frontend Vue via une API. Le système comprend aussi l’authentification, le contrôle d’accès et la séparation des données par commerce. Git et Docker ont accompagné le développement.'
      },
      p5: {
        title: 'Estimation du poids des bovins',
        description: 'Projet académique visant à estimer le poids des bovins à partir d’images. J’ai participé à la planification et au développement d’une solution réunissant un frontend Vue.js, un backend Laravel relié par API, un module Python de traitement d’images et d’estimation par IA, ainsi qu’une application Android Studio pour les prises de vue sur le terrain. Docker et Git ont été utilisés pendant le développement.'
      },
      p6: {
        title: 'Guide touristique multimédia du Costa Rica',
        description: 'Projet académique permettant d’explorer des destinations du Costa Rica à travers des images, de l’audio, de la vidéo et des données structurées. J’ai développé cette expérience web interactive avec les technologies natives du navigateur : HTML5, CSS3, JavaScript ES6+ et Web Components.'
      },
      p7: {
        title: 'Recueil de chants numérique',
        description: 'Application web multimédia académique développée avec Vue.js pour gérer et présenter le répertoire musical de l’Iglesia del Norte. Elle organise les chants et en facilite la consultation depuis une interface numérique.'
      }
    },
    filters: { title: 'Filtrer', category: 'Catégorie', technology: 'Technologie', all: 'Tous', clear: 'Effacer les filtres' },
    about: {
      title: 'À propos et profil technique',
      description: 'Ma formation en informatique de gestion me permet d’aborder les projets sous plusieurs angles : analyse, planification et modélisation ; développement full-stack ; administration de bases de données ; et réseaux. J’ai appliqué cette approche dans des projets académiques et personnels, en contribuant à différentes étapes, de la conception à la mise en œuvre. Je recherche maintenant une première opportunité professionnelle pour contribuer à une équipe et continuer à progresser.',
      skills: ['Langages', 'Bases de données', 'Frameworks / API', 'Outils'],
      education: 'Formation',
      studies: [
        'Baccalauréat en informatique de gestion',
        'Diplôme d’enseignement secondaire — section français avancé',
        'Technicien en guide naturaliste',
        'Cours de sensibilisation à la sécurité numérique',
        'Cours de service à la clientèle'
      ]
    },
    generalProfile: {
      label: 'Au-delà de l’informatique',
      title: 'Profil général',
      intro: 'Mon expérience en dehors du domaine technologique associe la pratique musicale, les travaux de construction et le dessin, ainsi que des connaissances de base en installations électriques résidentielles. J’ai développé ces compétences lors d’activités académiques et à l’église, ainsi qu’à travers des tâches pratiques.',
      knowledgeTitle: 'Compétences et expérience pratique',
      knowledge: [
        {
          title: 'Musique',
          description: 'Je joue de plusieurs instruments et ai développé cette pratique lors d’activités à l’église et académiques.',
          details: ['Piano', 'Basse', 'Guitare', 'Batterie', 'Ukulélé']
        },
        {
          title: 'Installations électriques résidentielles',
          description: 'Connaissances de base des circuits électriques domestiques et des raccordements pour une maison.',
          details: ['Prises', 'Ampoules', 'Raccordements électriques']
        },
        {
          title: 'Construction et gros œuvre',
          description: 'Expérience pratique dans différentes tâches de construction et de finition des espaces.',
          details: ['Pose de carrelage', 'Sols', 'Enduit', 'Peinture des murs']
        },
        {
          title: 'Dessin artistique',
          description: 'Je réalise principalement des paysages au crayon, en noir et blanc.',
          details: ['Crayon', 'Noir et blanc', 'Paysages']
        }
      ],
      licensesTitle: 'Permis de conduire',
      carLicense: 'Automobile · B1',
      motorcycleLicense: 'Moto · A2'
    },
    contact: {
      title: 'À la recherche de ma prochaine<br> opportunité professionnelle.',
      description: 'Je recherche une première opportunité professionnelle en développement full-stack, administration de bases de données, réseaux ou gestion de projets. Je m’intéresse aussi à l’automatisation et à l’intégration d’outils d’IA. Si mon profil correspond à un poste dans votre équipe, parlons-en.'
    },
    detail: {
      description: 'Description',
      demo: 'Démonstration',
      viewDemo: 'Voir la démo',
      noDemo: 'Ce projet ne dispose pas de démo publique.',
      documents: 'Documents',
      gallery: 'Galerie de captures ({count})',
      screenshot: 'Capture {number}',
      enlarge: 'Agrandir',
      closePreview: 'Fermer l’aperçu',
      enlarged: 'Image agrandie',
      previousImage: 'Image précédente',
      nextImage: 'Image suivante',
      scrollHint: 'Défiler pour explorer',
      notFound: 'Projet introuvable',
      missingProject: 'Le projet recherché n’existe pas ou a été déplacé.'
    },
    notFound: {
      title: 'Page introuvable',
      description: 'La page à laquelle vous essayez d’accéder n’existe pas.'
    },
    footer: 'Conçu et développé par Manuel Guzmán · React + Vite',
    logos: 'Technologies utilisées',
    technologies: { virtualMachines: 'Machines virtuelles' }
  }
}

const idiomaGuardado = typeof localStorage !== 'undefined' ? localStorage.getItem('portfolio-language') : null
let idiomaActual = ['es', 'en', 'fr'].includes(idiomaGuardado) ? idiomaGuardado : 'es'
const suscriptoresIdioma = new Set()

export function obtenerIdioma() {
  return idiomaActual
}

function suscribirIdioma(suscriptor) {
  suscriptoresIdioma.add(suscriptor)
  return () => suscriptoresIdioma.delete(suscriptor)
}

export function usarIdioma() {
  return useSyncExternalStore(suscribirIdioma, obtenerIdioma, () => 'es')
}

function actualizarIdiomaDocumento(nuevoIdioma) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = nuevoIdioma
  document.title = {
    es: 'Manuel Guzmán — Informática Empresarial & Sistemas',
    en: 'Manuel Guzmán — Business Informatics & Systems',
    fr: 'Manuel Guzmán — Informatique de gestion & systèmes'
  }[nuevoIdioma]
  const descripcion = document.querySelector('meta[name="description"]')
  if (descripcion) {
    descripcion.content = {
      es: 'Portafolio de Manuel Guzmán: desarrollo full-stack, bases de datos, redes y proyectos académicos y personales.',
      en: 'Manuel Guzmán’s portfolio: full-stack development, databases, networking, and academic and personal projects.',
      fr: 'Portfolio de Manuel Guzmán : développement full-stack, bases de données, réseaux et projets académiques et personnels.'
    }[nuevoIdioma]
  }
}

actualizarIdiomaDocumento(idiomaActual)

export function cambiarIdioma(nuevoIdioma) {
  if (!traducciones[nuevoIdioma]) return
  idiomaActual = nuevoIdioma
  localStorage.setItem('portfolio-language', nuevoIdioma)
  actualizarIdiomaDocumento(nuevoIdioma)
  suscriptoresIdioma.forEach((suscriptor) => suscriptor())
}

export function t(clave, variables = {}) {
  let valor = clave.split('.').reduce((objeto, parte) => objeto?.[parte], traducciones[idiomaActual])
  if (typeof valor !== 'string') return clave
  for (const [nombre, reemplazo] of Object.entries(variables)) {
    valor = valor.replaceAll(`{${nombre}}`, reemplazo)
  }
  return valor
}

export function proyectoLocalizado(proyecto) {
  const traduccion = traducciones[idiomaActual].projects[proyecto.id]
  return traduccion
    ? { ...proyecto, titulo: traduccion.title, descripcion: traduccion.description }
    : proyecto
}

export function tecnologiaLocalizada(tecnologia) {
  if (tecnologia.toLowerCase() === 'máquinas virtuales') return t('technologies.virtualMachines')
  return tecnologia
}

export function perfilLocalizado(perfil) {
  const idiomaTraducido = traducciones[idiomaActual]
  return {
    ...perfil,
    rol: {
      es: 'Desarrollo Full Stack · Bases de datos · Redes',
      en: 'Full-Stack Development · Databases · Networking',
      fr: 'Développement full-stack · Bases de données · Réseaux'
    }[idiomaActual],
    biografia: {
      es: 'Estudiante de cuarto año de Informática Empresarial en la UCR. Me interesa crear soluciones de principio a fin: planificar y modelar antes de desarrollar, trabajar con bases de datos y redes, y explorar la automatización y las herramientas de inteligencia artificial.',
      en: 'Fourth-year Business Informatics student at the University of Costa Rica. I enjoy building solutions end to end: planning and modeling before development, working with databases and networks, and exploring automation and AI tools.',
      fr: 'Étudiant en quatrième année d’informatique de gestion à l’Université du Costa Rica. J’aime concevoir des solutions de bout en bout : planifier et modéliser avant le développement, travailler avec les bases de données et les réseaux, et explorer l’automatisation et les outils d’IA.'
    }[idiomaActual],
    capasTecnicas: (perfil.capasTecnicas ?? []).map((capa, indice) => ({
      ...capa,
      titulo: idiomaTraducido.hero.layers[indice]
    }))
  }
}

export function tiposDeProyectoLocalizados(tipos) {
  return tipos.map((tipo) => ({
    ...tipo,
    label: t(`projects.${{ academico: 'academic', cliente: 'client', personal: 'personal' }[tipo.value]}`)
  }))
}
