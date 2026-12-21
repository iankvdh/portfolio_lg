import type { ImageMetadata } from 'astro';

const images = import.meta.glob<ImageMetadata>('../assets/projects/*.webp', {
  eager: true,
  import: 'default',
});
const brandImages = import.meta.glob<ImageMetadata>('../assets/brands/*.webp', {
  eager: true,
  import: 'default',
});

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
}

function image(project: string, index: number, alt: string): ProjectImage {
  return { src: images[`../assets/projects/${project}-${index}.webp`], alt };
}

export const projects = [
  {
    slug: 'atria',
    name: 'atria',
    subtitle: 'café & arte',
    disciplines: ['identidad visual', 'packaging', 'diseño digital'],
    color: '#745331',
    source: 'https://laragorecki.myportfolio.com/atria-1',
    description:
      'Un universo visual para café y arte. Una identidad que toma forma en vasos, bolsas, piezas gráficas y pequeños momentos cotidianos.',
    cover: image(
      'atria',
      1,
      'Identidad de Atria aplicada a una taza de café y papelería',
    ),
    preview: image('atria', 4, 'Bolsas y packaging de Atria, café y arte'),
    gallery: [
      image('atria', 0, 'Logotipo de Atria, café y arte, sobre fondo claro'),
      image('atria', 2, 'Vasos de Atria junto a una máquina de café'),
      image(
        'atria',
        3,
        'Aplicaciones de la identidad de Atria en un vaso y un menú',
      ),
      image('atria', 4, 'Bolsas de Atria y packaging para llevar'),
      image('atria', 5, 'Bolsas de panadería con el logotipo de Atria'),
      image('atria', 6, 'Menú y vaso de Atria sobre una mesa de madera'),
      image(
        'atria',
        7,
        'Sistema gráfico de Atria en indumentaria y cartelería',
      ),
      image('atria', 8, 'Piezas digitales de Atria para redes sociales'),
    ],
  },
  {
    slug: 'cki',
    name: 'cki',
    subtitle: 'arquitectura',
    disciplines: ['identidad visual', 'papelería'],
    color: '#3d505b',
    source: 'https://laragorecki.myportfolio.com/cki-arquitectura',
    description:
      'Identidad para un estudio de arquitectura. Geometría, contraste y una paleta contenida que acompaña la materialidad de sus espacios.',
    cover: image(
      'cki',
      4,
      'Tarjeta de CKI Arquitectura sobre una superficie de hormigón',
    ),
    preview: image(
      'cki',
      1,
      'Logotipo de CKI Arquitectura sobre sombras y hormigón',
    ),
    gallery: [
      image('cki', 1, 'Logotipo de CKI Arquitectura sobre sombras y hormigón'),
      image(
        'cki',
        2,
        'Paleta y logotipo de CKI junto a una fachada arquitectónica',
      ),
      image('cki', 3, 'Sistema de papelería del estudio CKI Arquitectura'),
      image('cki', 4, 'Tarjetas de presentación de CKI Arquitectura'),
    ],
  },
  {
    slug: 'meglio',
    name: 'meglio',
    subtitle: 'café en cápsulas',
    disciplines: [
      'identidad visual',
      'packaging',
      'diseño digital',
      'brand spaces',
    ],
    color: '#173b30',
    source: 'https://laragorecki.myportfolio.com/atria',
    description:
      'Una identidad que vive alrededor del café. Packaging, piezas digitales y aplicaciones en el espacio construyen un mismo mundo de marca.',
    cover: image(
      'meglio',
      12,
      'Aplicación de la identidad de Meglio en un quiosco de café',
    ),
    preview: image(
      'meglio',
      11,
      'Caja y vaso de café con la identidad de Meglio',
    ),
    gallery: [
      image('meglio', 0, 'Logotipo de Meglio sobre una textura de café'),
      image(
        'meglio',
        3,
        'Sistema de imágenes de distintas variedades de café de Meglio',
      ),
      image('meglio', 6, 'Packaging y cápsulas de Meglio cortado'),
      image('meglio', 7, 'Packaging y cápsulas de Meglio latte'),
      image('meglio', 9, 'Stickers de Meglio sobre una imagen de café'),
      image('meglio', 10, 'Bolsas de tela con el logotipo de Meglio'),
      image('meglio', 11, 'Packaging de envío y vaso de Meglio'),
      image('meglio', 12, 'Identidad de Meglio aplicada a un quiosco de café'),
      image(
        'meglio',
        14,
        'Sistema de comunicación de Meglio en piezas digitales',
      ),
      image(
        'meglio',
        15,
        'Sitio de Meglio presentado en una computadora portátil',
      ),
    ],
  },
];

export const services = [
  {
    name: 'estrategia de marca',
    text: 'Investigación, análisis de competencia, posicionamiento, público, conceptualización y naming.',
    piece: image('atria', 7, 'Aplicaciones del universo visual de Atria'),
  },
  {
    name: 'identidad visual',
    text: 'Logotipo, sistema gráfico, paleta cromática, tipografías, recursos visuales y manual de marca.',
    piece: image('cki', 1, 'Identidad visual de CKI Arquitectura'),
  },
  {
    name: 'dirección de arte',
    text: 'Conceptualización de campañas, universos visuales, key visuals y comunicación de marca.',
    piece: image('meglio', 3, 'Dirección visual de piezas de café de Meglio'),
  },
  {
    name: 'diseño digital',
    text: 'Diseño web, redes sociales y sistemas de comunicación digital.',
    piece: image('meglio', 14, 'Comunicación digital de Meglio'),
  },
  {
    name: 'packaging y aplicaciones',
    text: 'Envases, etiquetas, merchandising, papelería y materiales de comunicación.',
    piece: image('atria', 5, 'Packaging de Atria'),
  },
  {
    name: 'brand spaces',
    text: 'Conceptualización visual de espacios comerciales, fachadas, ambientación de marca y señalética.',
    piece: image('meglio', 12, 'Aplicación de Meglio en un espacio comercial'),
  },
];

export const clients = [
  ['rda-mobility', 'RDA Mobility'],
  ['farbea', 'Farbea'],
  ['brio', 'Brio Calafate'],
  ['vina', 'Vina Wines & Market'],
  ['billabong', 'Billabong'],
  ['element', 'Element'],
  ['nixon', 'Nixon'],
].map(([slug, name]) => ({
  name,
  src: brandImages[`../assets/brands/${slug}.webp`],
}));

export const collaborations = [
  ['farmacity', 'Farmacity'],
  ['simplicity', 'Simplicity'],
  ['the-food-market', 'The Food Market'],
].map(([slug, name]) => ({
  name,
  src: brandImages[`../assets/brands/${slug}.webp`],
}));

// Los recortes web derivan del portfolio público. Los originales quedan fuera del repo.
export const brandSource = 'https://laragorecki.myportfolio.com/marcas';
