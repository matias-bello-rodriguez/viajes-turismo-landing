import { useState, type FormEvent } from "react";
import { Badge } from "./components/ui/badge";
import { Button, ButtonLink } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Container, Section } from "./components/ui/section";

const GROUP_URL = "https://www.facebook.com/groups/1383047322196601/";
const img = (id: string, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

const nav = [
  ["Destinos", "#destinos"],
  ["Beneficios", "#beneficios"],
  ["Testimonios", "#testimonios"],
  ["Preguntas", "#faq"],
];

const destinos = [
  { nombre: "Machu Picchu", pais: "Perú", tag: "Aventura", img: "photo-1587595431973-160d0d94add1", texto: "La ciudadela inca entre montañas: trekking, historia y paisajes que no se olvidan." },
  { nombre: "Río de Janeiro", pais: "Brasil", tag: "Playa", img: "photo-1483729558449-99ef09a8c325", texto: "Playas icónicas, samba y vistas desde el Pan de Azúcar y el Cristo Redentor." },
  { nombre: "París", pais: "Francia", tag: "Cultura", img: "photo-1502602898657-3e91760cbb34", texto: "Museos, cafés y paseos junto al Sena. Tips para recorrerla sin gastar de más." },
  { nombre: "Barcelona", pais: "España", tag: "Ciudad", img: "photo-1583422409516-2895a77efded", texto: "Gaudí, tapas y Mediterráneo. Rutas armadas por miembros del grupo." },
  { nombre: "Santorini", pais: "Grecia", tag: "Romántico", img: "photo-1570077188670-e3a8d69ac5ff", texto: "Atardeceres en Oía, casas blancas y aguas turquesas en el Egeo." },
  { nombre: "Caribe", pais: "Varios destinos", tag: "Relax", img: "photo-1507525428034-b723cf961d3e", texto: "All inclusive, islas y arena blanca: comparamos opciones y temporadas." },
];

const beneficios = [
  { icono: "💸", titulo: "Ofertas y promociones", texto: "Vuelos baratos, paquetes y descuentos que comparte la comunidad apenas aparecen." },
  { icono: "🗺️", titulo: "Itinerarios reales", texto: "Rutas probadas por otros viajeros, con presupuestos y tiempos realistas." },
  { icono: "🤝", titulo: "Comunidad que ayuda", texto: "Preguntá lo que necesites: documentación, seguros, transporte o dónde comer." },
  { icono: "📸", titulo: "Inspiración diaria", texto: "Fotos y experiencias de miembros que te van a dar ganas de armar la valija." },
];

const testimonios = [
  { nombre: "Lucía M.", ciudad: "Buenos Aires", texto: "Gracias al grupo encontré un vuelo a Cusco a mitad de precio y armé todo el itinerario con los consejos de otros miembros." },
  { nombre: "Carlos R.", ciudad: "Montevideo", texto: "Hice mi primer viaje solo a Europa. Las recomendaciones de alojamiento y transporte me ahorraron muchísimo." },
  { nombre: "Andrea P.", ciudad: "Santiago", texto: "Es un grupo muy respetuoso y activo. Siempre hay alguien que responde rápido y con buena onda." },
];

const faqs = [
  { q: "¿Unirme al grupo tiene algún costo?", a: "No. Viajes Turismo es un grupo público y gratuito de Facebook. Solo necesitás una cuenta de Facebook para unirte." },
  { q: "¿Qué tipo de publicaciones se comparten?", a: "Ofertas de viaje, consultas, itinerarios, fotos, reseñas de alojamientos y experiencias de viaje de los miembros." },
  { q: "¿Puedo publicar mis propias consultas?", a: "¡Claro! La comunidad está para ayudarse. Te pedimos respetar las reglas del grupo y evitar el spam." },
  { q: "¿El grupo vende paquetes turísticos?", a: "El grupo es un espacio de comunidad. Si alguien comparte una oferta, te recomendamos verificar siempre la agencia o el proveedor antes de pagar." },
];

const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");

function Newsletter() {
  const [sent, setSent] = useState(false);
  // ponytail: no backend; the form only confirms locally. Wire to a mailing service when one exists.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  if (sent) return <p role="status" className="text-brand-100">¡Gracias! Te avisaremos de las mejores ofertas.</p>;
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      <label htmlFor="email" className="sr-only">
        Correo electrónico
      </label>
      <Input id="email" type="email" required placeholder="tu@correo.com" autoComplete="email" />
      <Button type="submit">Suscribirme</Button>
    </form>
  );
}

export default function App() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-2">
        Saltar al contenido
      </a>

      <header className="absolute inset-x-0 top-0 z-20">
        <Container className="flex h-20 items-center justify-between">
          <a href="#" className="text-xl font-extrabold text-white">
            ✈️ Viajes Turismo
          </a>
          <nav aria-label="Principal" className="hidden gap-8 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-white/90 hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <ButtonLink href={GROUP_URL} target="_blank" rel="noopener noreferrer" size="sm" variant="secondary">
            Únete al grupo
          </ButtonLink>
        </Container>
      </header>

      <main id="contenido">
        {/* Hero */}
        <section
          aria-labelledby="hero-titulo"
          className="relative flex min-h-[90vh] items-center bg-brand-700 bg-cover bg-center"
          style={{ backgroundImage: `linear-gradient(to bottom right, rgb(21 94 117 / .85), rgb(249 115 22 / .55)), url(${img("photo-1507525428034-b723cf961d3e", 1920)})` }}
        >
          <Container className="py-32 text-white">
            <Badge className="bg-white/20 text-white backdrop-blur">Más de 1.300 viajeros en la comunidad</Badge>
            <h1 id="hero-titulo" className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              Descubrí el mundo junto a otros viajeros
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">
              En <strong>Viajes Turismo</strong> compartimos destinos, ofertas, consejos e historias para que tu próximo viaje sea
              inolvidable.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={GROUP_URL} target="_blank" rel="noopener noreferrer" size="lg">
                Únete al grupo
              </ButtonLink>
              <ButtonLink href="#destinos" size="lg" variant="outline">
                Ver destinos
              </ButtonLink>
            </div>
          </Container>
        </section>

        <Section
          id="destinos"
          eyebrow="Destinos destacados"
          title="Los favoritos de la comunidad"
          subtitle="Los lugares de los que más se habla en el grupo, con tips de quienes ya los visitaron."
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinos.map((d) => (
              <li key={d.nombre}>
                <Card className="group h-full transition-shadow hover:shadow-xl">
                  <div className="aspect-[4/3] overflow-hidden bg-linear-to-br from-brand-500 to-sun-400">
                    <img
                      src={img(d.img)}
                      alt={`${d.nombre}, ${d.pais}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <CardContent>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle>{d.nombre}</CardTitle>
                      <Badge>{d.tag}</Badge>
                    </div>
                    <p className="text-sm font-medium text-brand-600">{d.pais}</p>
                    <CardDescription>{d.texto}</CardDescription>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="beneficios"
          eyebrow="Beneficios"
          title="¿Por qué unirte a Viajes Turismo?"
          subtitle="Una comunidad gratuita para viajar más, mejor y gastando menos."
          className="bg-brand-50"
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {beneficios.map((b) => (
              <li key={b.titulo}>
                <Card className="h-full border-transparent">
                  <CardContent>
                    <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-xl bg-sun-500/10 text-2xl">
                      {b.icono}
                    </span>
                    <CardTitle className="mt-4">{b.titulo}</CardTitle>
                    <CardDescription>{b.texto}</CardDescription>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="testimonios" eyebrow="Testimonios" title="Lo que dicen nuestros miembros">
          <ul className="grid gap-6 md:grid-cols-3">
            {testimonios.map((t) => (
              <li key={t.nombre}>
                <Card className="h-full">
                  <CardContent>
                    <figure>
                      <p aria-label="5 de 5 estrellas" className="text-sun-500">
                        ★★★★★
                      </p>
                      <blockquote className="mt-4 text-slate-700">“{t.texto}”</blockquote>
                      <figcaption className="mt-6 flex items-center gap-3">
                        <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                          {initials(t.nombre)}
                        </span>
                        <span>
                          <span className="block font-semibold text-slate-900">{t.nombre}</span>
                          <span className="block text-sm text-slate-500">{t.ciudad}</span>
                        </span>
                      </figcaption>
                    </figure>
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
              Tu próxima aventura empieza acá
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">Sumate gratis y empezá a planear con la comunidad.</p>
            <ButtonLink href={GROUP_URL} target="_blank" rel="noopener noreferrer" size="lg" variant="secondary" className="mt-8">
              Únete al grupo
            </ButtonLink>
          </Container>
        </section>
      </main>

      <footer className="bg-slate-900 py-14 text-slate-300">
        <Container className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-xl font-extrabold text-white">✈️ Viajes Turismo</p>
            <p className="mt-3 text-sm">Comunidad de viajeros en Facebook para compartir destinos, ofertas y experiencias.</p>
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
                <a href={GROUP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Grupo de Facebook
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="font-semibold text-white">Recibí ofertas de viaje</p>
            <p className="mb-4 mt-3 text-sm">Las mejores promociones, directo a tu correo.</p>
            <Newsletter />
          </div>
        </Container>
        <Container className="mt-12 border-t border-slate-800 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Viajes Turismo. Sitio no afiliado a Meta Platforms, Inc.
        </Container>
      </footer>
    </>
  );
}
