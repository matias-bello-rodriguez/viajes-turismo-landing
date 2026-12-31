import { Badge } from "./components/ui/badge";
import { ButtonLink } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "./components/ui/card";
import { Container, Section } from "./components/ui/section";

// Real facts from the public Facebook group (logged-out view, 2026-12-31).
const GROUP_URL = "https://www.facebook.com/groups/1383047322196601/";
const NAME = "Viajes Turismo S.C.";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const nav = [
  ["Recorridos", "#recorridos"],
  ["Nosotros", "#nosotros"],
  ["Preguntas", "#faq"],
];

const datos = [
  ["1,3 mil", "miembros en el grupo"],
  ["2022", "año de creación"],
  ["Público", "cualquiera puede verlo"],
  ["🇨🇱", "viajes por todo Chile"],
];

// ponytail: reference regions only; the group's real departures/prices aren't visible logged-out.
const zonas = [
  { zona: "Norte", lugar: "Valle de la Luna, San Pedro de Atacama", img: "/img/norte-valle-de-la-luna.jpg", texto: "Desierto, salares y cielos limpios en el norte grande." },
  { zona: "Centro", lugar: "Valparaíso", img: "/img/centro-valparaiso.jpg", texto: "Puerto, cerros y patrimonio en la costa central." },
  { zona: "Sur", lugar: "Pucón y Volcán Villarrica", img: "/img/sur-villarrica.jpg", texto: "Lagos, volcanes y bosques de La Araucanía." },
  { zona: "Austral", lugar: "Torres del Paine", img: "/img/austral-torres-del-paine.jpg", texto: "Las torres y los cuernos de la Patagonia chilena.", top: true },
];

const razones = [
  { icono: "🚌", titulo: "Viajes en bus", texto: "Recorremos Chile por tierra, en buses de turismo como el de nuestra foto de portada." },
  { icono: "🇨🇱", titulo: "De norte a sur", texto: "Viajes de turismo a lo largo de Chile: norte, centro, sur y zona austral." },
  { icono: "📣", titulo: "Salidas en el grupo", texto: "Las fechas, recorridos y precios de cada viaje se publican directamente en el grupo." },
  { icono: "👥", titulo: "Comunidad abierta", texto: "Un grupo público con 1,3 mil miembros. Unirse es gratis." },
];

const faqs = [
  { q: `¿Qué es ${NAME}?`, a: "Un grupo público de Facebook dedicado a viajes de turismo a lo largo de Chile, creado el 13 de marzo de 2022." },
  { q: "¿Tiene costo unirse?", a: "No. Es un grupo público: cualquier persona puede ver lo que se publica y unirse gratis con su cuenta de Facebook." },
  { q: "¿Dónde veo las fechas y precios de los viajes?", a: "Se publican en el grupo. Únete y revisa las publicaciones, o deja tu consulta directamente allí." },
  { q: "¿Cómo contacto a los organizadores?", a: "A través del grupo de Facebook: publica tu consulta en el grupo o escribe a su administración." },
];

const creditos = [
  ["Valle de la Luna", "Carlos Teixidor Cadenas", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:El_Valle_de_la_Luna_(Chile).jpg"],
  ["Valparaíso", "Fflemingl", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Intendencia3.JPG"],
  ["Volcán Villarrica", "idobi", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Villarrica.jpg"],
  ["Torres del Paine", "Karen Chan 16 y Miguel.v", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Torres_del_Paine_y_cuernos_del_Paine,_montaje.jpg"],
];

export default function App() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-2">
        Saltar al contenido
      </a>

      <header className="absolute inset-x-0 top-0 z-20">
        <Container className="flex h-20 items-center justify-between">
          <a href="#" className="text-xl font-extrabold text-white">
            🚌 {NAME}
          </a>
          <nav aria-label="Principal" className="hidden gap-8 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-white/90 hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <ButtonLink href={GROUP_URL} {...ext} size="sm" variant="secondary">
            Únete al grupo
          </ButtonLink>
        </Container>
      </header>

      <main id="contenido">
        <section
          aria-labelledby="hero-titulo"
          className="relative flex min-h-[90vh] items-center bg-brand-700 bg-cover bg-center"
          style={{ backgroundImage: "linear-gradient(to right, rgb(15 23 42 / .85), rgb(15 23 42 / .35)), url(/img/portada-grupo.jpg)" }}
        >
          <Container className="py-32 text-white">
            <Badge className="bg-white/20 text-white backdrop-blur">Grupo público de Facebook · 1,3 mil miembros</Badge>
            <h1 id="hero-titulo" className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              Viajes de turismo a lo largo de Chile 🇨🇱
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">
              <strong>{NAME}</strong> reúne desde 2022 a viajeros que quieren recorrer Chile. Únete al grupo para enterarte de las
              próximas salidas.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={GROUP_URL} {...ext} size="lg">
                Únete al grupo
              </ButtonLink>
              <ButtonLink href="#recorridos" size="lg" variant="outline">
                Ver recorridos
              </ButtonLink>
            </div>
          </Container>
        </section>

        <section aria-label="El grupo en cifras" className="border-b border-slate-200 bg-white">
          <Container className="grid grid-cols-2 gap-6 py-10 text-center md:grid-cols-4">
            {datos.map(([valor, label]) => (
              <div key={label}>
                <p className="text-3xl font-extrabold text-brand-700">{valor}</p>
                <p className="mt-1 text-sm text-slate-600">{label}</p>
              </div>
            ))}
          </Container>
        </section>

        <Section
          id="recorridos"
          eyebrow="Recorridos"
          title="Chile de norte a sur"
          subtitle="Algunos de los destinos que ofrece el país. Las salidas, fechas y precios vigentes se publican en el grupo."
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {zonas.map((z) => (
              <li key={z.zona}>
                <Card className="group flex h-full flex-col transition-shadow hover:shadow-xl">
                  <div className="aspect-[4/3] overflow-hidden bg-linear-to-br from-brand-500 to-sun-400">
                    <img
                      src={z.img}
                      alt={z.lugar}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${z.top ? "object-top" : ""}`}
                    />
                  </div>
                  <CardContent className="flex flex-1 flex-col">
                    <Badge className="self-start">{z.zona}</Badge>
                    <CardTitle className="mt-3">{z.lugar}</CardTitle>
                    <CardDescription className="flex-1">{z.texto}</CardDescription>
                    <a href={GROUP_URL} {...ext} className="mt-4 text-sm font-semibold text-brand-600 hover:underline">
                      Consultar salidas en el grupo →
                    </a>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="nosotros"
          eyebrow="Nosotros"
          title={`¿Por qué unirte a ${NAME}?`}
          subtitle="Una comunidad abierta para descubrir Chile viajando por tierra."
          className="bg-brand-50"
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {razones.map((r) => (
              <li key={r.titulo}>
                <Card className="h-full border-transparent">
                  <CardContent>
                    <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-xl bg-sun-500/10 text-2xl">
                      {r.icono}
                    </span>
                    <CardTitle className="mt-4">{r.titulo}</CardTitle>
                    <CardDescription>{r.texto}</CardDescription>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Preguntas frecuentes" className="bg-slate-50">
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-6 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {f.q}
                  <span aria-hidden="true" className="text-xl text-brand-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <section aria-labelledby="cta-titulo" className="bg-linear-to-r from-brand-600 to-sun-500 py-20 text-center text-white">
          <Container>
            <h2 id="cta-titulo" className="text-3xl font-extrabold sm:text-4xl">
              ¿Listo para recorrer Chile?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">Únete gratis al grupo y entérate de las próximas salidas.</p>
            <ButtonLink href={GROUP_URL} {...ext} size="lg" variant="secondary" className="mt-8">
              Únete al grupo
            </ButtonLink>
          </Container>
        </section>
      </main>

      <footer className="bg-slate-900 py-14 text-slate-300">
        <Container className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-xl font-extrabold text-white">🚌 {NAME}</p>
            <p className="mt-3 text-sm">Viajes de turismo a lo largo de Chile 🇨🇱. Grupo público de Facebook creado en marzo de 2022.</p>
          </div>
          <nav aria-label="Pie de página">
            <p className="font-semibold text-white">Secciones</p>
            <ul className="mt-3 space-y-2 text-sm">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={GROUP_URL} {...ext} className="hover:text-white">
                  Grupo de Facebook
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="font-semibold text-white">Créditos de imágenes</p>
            <ul className="mt-3 space-y-1 text-xs text-slate-400">
              <li>Portada: foto publicada por el grupo {NAME} en Facebook.</li>
              {creditos.map(([lugar, autor, lic, url]) => (
                <li key={lugar}>
                  <a href={url} {...ext} className="hover:text-white">
                    {lugar}
                  </a>
                  : {autor}, {lic}, vía Wikimedia Commons.
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <Container className="mt-12 border-t border-slate-800 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} {NAME}. Sitio no afiliado a Meta Platforms, Inc.
        </Container>
      </footer>
    </>
  );
}
