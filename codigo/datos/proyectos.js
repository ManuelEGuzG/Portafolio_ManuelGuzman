/**
 * proyectos.js
 * -----------------------------------------------------------------------
 * Fuente de datos de los proyectos del portafolio.
 *
 * Estructura de cada proyecto:
 * @typedef {Object} Proyecto
 * @property {string} id - Identificador único y URL-friendly.
 * @property {string} titulo - Nombre del proyecto en español.
 * @property {string} descripcion - Descripción del proyecto en español.
 * @property {string[]} tecnologias - Tecnologías usadas en el proyecto.
 * @property {'academico'|'cliente'|'personal'} tipo - Categoría del proyecto.
 * @property {string} urlDemo - Enlace público a la demo o cadena vacía si no existe.
 * @property {string[]} imagenes - Imágenes del proyecto; la primera es la portada.
 * @property {{ titulo: string, url: string }[]} documentos - Documentos de referencia.
 * -----------------------------------------------------------------------
 */
/** @type {Proyecto[]} */
export const proyectos = [
  {
    id: 'p1',
    titulo: 'Plataforma de reserva de canchas',
    descripcion:
      'SPORTRA es una plataforma web y móvil que conecta a deportistas con complejos deportivos y facilita la búsqueda y reserva de canchas. En este proyecto personal participé desde la planificación y el diseño hasta la implementación. La solución reúne la búsqueda de instalaciones, la consulta de disponibilidad y la gestión de solicitudes, además de herramientas para que cada complejo administre sus espacios y horarios.',
    tecnologias: ['Vue.js', 'TypeScript', 'Ionic', 'Laravel', 'PHP', 'SQLite', 'MySQL', 'Laravel Reverb'],
    tipo: 'personal',
    urlDemo: '',
    imagenes: [
      '/Imagenes/p1/1.png',
      '/Imagenes/p1/2.png',
      '/Imagenes/p1/3.png',
      '/Imagenes/p1/4.png',
      '/Imagenes/p1/5.png',
      '/Imagenes/p1/6.png'
    ],
    documentos: []
  },
  {
    id: 'p2',
    titulo: 'Aplicación E-commerce para Tienda de Ropa',
    descripcion:
      'Proyecto académico de comercio electrónico para una tienda de ropa, enfocado en la gestión de ventas y operaciones comerciales. Participé en el desarrollo de componentes frontend y backend, el modelado de datos en PostgreSQL, la integración de servicios mediante Web API y la configuración de una base de datos en un entorno virtualizado con conexiones remotas entre terminales.',
    tecnologias: ['ASP.NET Core', 'PostgreSQL', 'Web API', 'C#'],
    tipo: 'academico',
    urlDemo: '',
    imagenes: [
      '/Imagenes/p2/1.png',
      '/Imagenes/p2/2.png'
    ],
    documentos: []
  },
  {
    id: 'p3',
    titulo: 'Implementación de Sistema de Telefonía IP',
    descripcion:
      'Proyecto académico de telefonía IP montado en máquinas virtuales. Participé en la planificación y configuración del servidor de llamadas, la administración de parámetros mediante Webmin y la integración de clientes para simular llamadas entre entornos virtualizados. El trabajo aplica conceptos de redes, infraestructura y servicios.',
    tecnologias: ['VoIP', 'Webmin', 'Máquinas virtuales'],
    tipo: 'academico',
    urlDemo: '',
    imagenes: [
      '/Imagenes/p3/1.png'
    ],
    documentos: []
  },
  {
    id: 'p4',
    titulo: 'Sistema de gestión para pequeños comercios',
    descripcion:
      'NexusStore es una aplicación web personal para gestionar inventario y ventas en pequeños comercios. Participé desde la planificación hasta la implementación de sus módulos de inventario, ventas, panel y reportes. El backend Laravel, organizado en controladores, servicios y modelos, se integra con el frontend Vue mediante una API; también incorpora autenticación, control de acceso y separación de datos por comercio. Usé Git y Docker durante el desarrollo.',
    tecnologias: ['Laravel', 'Vue.js', 'MySQL', 'Git', 'Docker'],
    tipo: 'personal',
    urlDemo: '',
    imagenes: [
      '/Imagenes/NexusStore.png',
      '/Imagenes/p4/1.png',
      '/Imagenes/p4/2.png',
      '/Imagenes/p4/3.png',
      '/Imagenes/p4/4.png',
      '/Imagenes/p4/5.png',
      '/Imagenes/p4/6.png',
      '/Imagenes/p4/7.png',
      '/Imagenes/p4/8.png'
    ],
    documentos: []
  },
  {
    id: 'p5',
    titulo: 'Estimación de peso bovino',
    descripcion:
      'Proyecto académico para estimar el peso de bovinos a partir de imágenes. Participé en la planificación y desarrollo de una solución que integra un frontend Vue.js, un backend Laravel conectado mediante API, un módulo Python de procesamiento y estimación con IA, y una aplicación Android Studio para capturar imágenes en campo. Se utilizaron Docker y Git durante el desarrollo.',
    tecnologias: ['Laravel', 'Vue.js', 'MySQL', 'Docker', 'Python', 'Android Studio'],
    tipo: 'academico',
    urlDemo: '',
    imagenes: [
      '/Imagenes/Bovweight.png',
      '/Imagenes/p5/1.png',
      '/Imagenes/p5/2.png',
      '/Imagenes/p5/3.png',
      '/Imagenes/p5/4.png',
      '/Imagenes/p5/5.png',
      '/Imagenes/p5/6.png',
      '/Imagenes/p5/7.png',
      '/Imagenes/p5/8.png',
      '/Imagenes/p5/9.png',
      '/Imagenes/p5/10.png',
      '/Imagenes/p5/11.png',
      '/Imagenes/p5/12.png',
      '/Imagenes/p5/13.png'
    ],
    documentos: []
  },
  {
    id: 'p6',
    titulo: 'Guía Turística Multimedia de Costa Rica',
    descripcion:
      'Proyecto académico desarrollado para explorar destinos turísticos de Costa Rica mediante imágenes, audio, video y datos estructurados. Construí la aplicación con tecnologías nativas del navegador —HTML5, CSS3, JavaScript ES6+ y Web Components—, organizando el contenido en una experiencia web interactiva.',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    tipo: 'academico',
    urlDemo: 'https://manueleguzg.github.io/Gu-a-Tur-stica-Multimedia-de-Costa-Rica/',
    imagenes: [
      '/Imagenes/Guia.png',
      '/Imagenes/p6/1.png',
      '/Imagenes/p6/2.png',
      '/Imagenes/p6/3.png',
      '/Imagenes/p6/4.png',
      '/Imagenes/p6/5.png',
      '/Imagenes/p6/6.png'

    ],
    documentos: []
  },
  {
    id: 'p7',
    titulo: 'Cancionero Digital',
    descripcion:
      'Proyecto académico desarrollado con Vue.js para gestionar y presentar el repertorio musical de la Iglesia del Norte. La aplicación web multimedia organiza las canciones y facilita su consulta desde una interfaz digital.',
    tecnologias: ['Vue.js'],
    tipo: 'academico',
    urlDemo: 'https://manueleguzg.github.io/Norte-Song/',
    imagenes: [
      '/Imagenes/NorteSong.png',
      '/Imagenes/p7/1.png',
      '/Imagenes/p7/2.png',
      '/Imagenes/p7/3.png',
      '/Imagenes/p7/4.png',
      '/Imagenes/p7/5.png'
    ],
    documentos: []
  }
]

export const tiposDeProyecto = [
  { value: 'academico', label: 'Académico' },
  { value: 'cliente', label: 'Cliente real' },
  { value: 'personal', label: 'Personal' }
]