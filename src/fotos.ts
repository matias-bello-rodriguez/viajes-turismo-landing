// Photos live in public/img (resized to 1280px). Commons photos are CC BY / CC BY-SA and credited in the footer.
type Foto = { src: string; alt: string };

export const fotos = {
  portada: { src: "/img/portada-bus.jpg", alt: "Bus de turismo amarillo de dos pisos estacionado bajo un cielo con nubes" },
  nevados: { src: "/img/nevados.jpg", alt: "Laderas nevadas del volcán Nevados de Chillán bajo un cielo azul" },
  termas: { src: "/img/termas.jpg", alt: "Pasarela de madera roja junto a pozones termales rodeados de helechos" },
  vendimia: { src: "/img/vendimia.jpg", alt: "Racimos de uva tinta madura en la parra, listos para la vendimia" },
  chicha: { src: "/img/chicha.jpg", alt: "Parejas bailando cueca con trajes de huaso y china sobre un escenario" },
  estofado: { src: "/img/estofado.jpg", alt: "Plato de cazuela chilena con choclo, papa y carne" },
  viajeros: { src: "/img/viajeros.jpg", alt: "Grupo de viajeros caminando por un sendero verde frente a montañas nevadas" },
  campo: { src: "/img/campo.jpg", alt: "Potreros dorados en verano con cerco de madera y casas de campo al fondo" },
  sur: { src: "/img/sur.jpg", alt: "Volcán Osorno nevado sobre los saltos del río Petrohué" },
} satisfies Record<string, Foto>;

const lic = {
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

type Credito = { que: string; autor: string; url?: string; licencia?: keyof typeof lic };

export const licenciaUrl = (l: keyof typeof lic) => lic[l];

export const creditos: Credito[] = [
  { que: "Portada", autor: "Viajes Turismo S.C." },
  { que: "Nevados de Chillán", autor: "Pablo HC", licencia: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Volc%C3%A1n_Chill%C3%A1n.jpg" },
  { que: "Termas Geométricas", autor: "Falk2", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:J27_968_Termas_geom%C3%A9tricas.jpg" },
  { que: "Viña Undurraga", autor: "P. Hughes", licencia: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Chile_-_Vi%C3%B1a_Undurraga_04.jpg" },
  { que: "Cueca (BAFONA)", autor: "Ministerio de las Culturas, las Artes y el Patrimonio", licencia: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:BAFONA_cultura.gob.cl.jpg" },
  { que: "Cazuela de vacuno", autor: "Igallards7", licencia: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Cazuela_de_vacuno.jpg" },
  { que: "Cuernos del Paine", autor: "Achu744", licencia: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Cuernos_del_Paine_y_treaking.JPG" },
  { que: "Rauco Alto en verano", autor: "Lin linao", licencia: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Rauco_Alto_en_verano.jpg" },
  { que: "Volcán Osorno y saltos del Petrohué", autor: "Silvio Rossi", licencia: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Osorno_Volcano_and_Petrohu%C3%A9_Waterfalls.jpg" },
];
