import {
  Bus,
  CalendarDays,
  Check,
  Droplets,
  Grape,
  MapPin,
  MessageCircle,
  MountainSnow,
  PartyPopper,
  Plus,
  Soup,
  Ticket,
  Users,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "./components/ui/badge";
import { ButtonLink } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "./components/ui/card";
import { Container, Section } from "./components/ui/section";

// All data below comes from the organizer's own posts in the public Facebook group (read 2026-12-31).
const GROUP_URL = "https://www.facebook.com/groups/1383047322196601/";
const NAME = "Viajes Turismo S.C.";
const PHONE = "+56 9 8697 9736"; // "Reservas al" on the organizer's Nevados de Chillán flyer
const WHATSAPP_URL = `https://wa.me/56986979736?text=${encodeURIComponent("Hola, quiero consultar por las próximas salidas de Viajes Turismo S.C.")}`;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const nav = [
  ["Salidas", "#salidas"],
  ["Nosotros", "#nosotros"],
  ["Preguntas", "#faq"],
  ["Contacto", "#contacto"],
];

const datos: [string, string, LucideIcon][] = [
  ["1,3 mil", "miembros en el grupo", Users],
  ["Desde 2022", "organizando viajes", CalendarDays],
  ["$10.000", "pasajes desde", Ticket],
  ["Chile", "viajes por todo el país", MapPin],
];

type Salida = { icono: LucideIcon; tipo: string; titulo: string; fecha: string; precio: string; detalles: string[] };

const salidas: Salida[] = [
  { icono: MountainSnow, tipo: "Nieve", titulo: "Nevados de Chillán", fecha: "4 de julio de 2026", precio: "$20.000", detalles: ["Salida a las 6:30 AM", "Salida desde CV Alto"] },
  { icono: Soup, tipo: "Fiesta costumbrista", titulo: "Estofado de San Juan, Santa Juana", fecha: "27 de junio de 2026", precio: "Consultar", detalles: ["Reservas por teléfono o WhatsApp"] },
  { icono: Droplets, tipo: "Termas", titulo: "Termas de Manquecura", fecha: "Salida el 5 de junio de 2026", precio: "$160.000 por persona", detalles: ["Incluye hospedaje, alimentación y termas"] },
  { icono: Grape, tipo: "Fiesta costumbrista", titulo: "Fiesta de la Vendimia en Guarilihue", fecha: "Abril de 2026", precio: "$12.000 el pasaje", detalles: ["Artistas: Illapu", "Salida sábado a las 10:00 desde CV"] },
  { icono: Wine, tipo: "Fiesta costumbrista", titulo: "Fiesta de la Chicha en Florida", fecha: "4 de abril de 2026", precio: "$10.000 el pasaje", detalles: ["Salida 10:00 AM desde Lirquén", "Retorno 8:00 PM"] },
  { icono: Droplets, tipo: "Termas", titulo: "Termas de Manquecura", fecha: "22 al 24 de agosto de 2025", precio: "$140.000", detalles: ["Una noche de estadía, dos almuerzos y una cena bailable", "Se repitió en septiembre de 2025"] },
];

const razones = [
  { icono: Bus, titulo: "Viajes en bus", texto: "Paseos por el día y escapadas de fin de semana en bus de turismo." },
  { icono: PartyPopper, titulo: "Fiestas costumbristas", texto: "Fiesta de la Chicha, Fiesta de la Vendimia, Estofado de San Juan y más." },
  { icono: Droplets, titulo: "Termas y nieve", texto: "Escapadas a las Termas de Manquecura y a los Nevados de Chillán." },
  { icono: MessageCircle, titulo: "Reserva por WhatsApp", texto: `Consulta fechas, cupos y precios directamente al ${PHONE}.` },
];

const faqs = [
  { q: "¿Cómo reservo un viaje?", a: `Escríbenos por WhatsApp al ${PHONE} o deja tu consulta en el grupo de Facebook.` },
  { q: "¿Desde dónde salen los viajes?", a: "Depende de cada salida. En los viajes publicados, las salidas han sido desde Lirquén y desde CV Alto." },
  { q: "¿Cuánto cuestan?", a: "Los pasajes a fiestas costumbristas han costado entre $10.000 y $12.000, la nieve $20.000 y las escapadas a termas con alojamiento y comidas entre $140.000 y $160.000 por persona." },
  { q: "¿Dónde veo las próximas salidas?", a: "Se publican en el grupo de Facebook. También puedes consultar por WhatsApp." },
  { q: "¿Tiene costo unirse al grupo?", a: "No. Es un grupo público de Facebook: cualquier persona puede ver lo que se publica y unirse gratis." },
];

export default function App() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-2">
        Saltar al contenido
      </a>

      <header className="absolute inset-x-0 top-0 z-20">
        <Container className="flex h-20 items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-xl font-extrabold text-white">
            <Bus aria-hidden="true" className="size-6" />
            {NAME}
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
              Viajes de turismo a lo largo de Chile
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">
              Paseos en bus a fiestas costumbristas, termas y nieve. Salidas desde Lirquén y CV Alto, con pasajes desde $10.000.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={WHATSAPP_URL} {...ext} size="lg">
                <MessageCircle aria-hidden="true" className="size-5" />
                Reservar por WhatsApp
              </ButtonLink>
              <ButtonLink href={GROUP_URL} {...ext} size="lg" variant="outline">
                Únete al grupo
              </ButtonLink>
            </div>
          </Container>
        </section>

        <section aria-label="El grupo en cifras" className="border-b border-slate-200 bg-white">
          <Container className="grid grid-cols-2 gap-6 py-10 text-center md:grid-cols-4">
            {datos.map(([valor, label, Icon]) => (
              <div key={label} className="flex flex-col items-center">
                <Icon aria-hidden="true" className="mb-2 size-6 text-brand-600" />
                <p className="text-3xl font-extrabold text-brand-700">{valor}</p>
                <p className="mt-1 text-sm text-slate-600">{label}</p>
              </div>
            ))}
          </Container>
        </section>

        <Section
          id="salidas"
          eyebrow="Salidas recientes"
          title="Nuestros últimos viajes"
          subtitle="Viajes publicados en el grupo en 2025 y 2026. Para las próximas fechas y precios vigentes, consulta por WhatsApp o en el grupo."
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {salidas.map((s) => (
              <li key={s.titulo + s.fecha}>
                <Card className="flex h-full flex-col transition-shadow hover:shadow-xl">
                  <div className="flex items-center justify-between bg-linear-to-br from-brand-600 to-sun-500 px-6 py-5 text-white">
                    <s.icono aria-hidden="true" className="size-9" strokeWidth={1.75} />
                    <span className="flex items-center gap-1.5 text-right text-sm font-semibold">
                      <CalendarDays aria-hidden="true" className="size-4" />
                      {s.fecha}
                    </span>
                  </div>
                  <CardContent className="flex flex-1 flex-col">
                    <Badge className="self-start">{s.tipo}</Badge>
                    <CardTitle className="mt-3">{s.titulo}</CardTitle>
                    <ul className="mt-2 flex-1 space-y-1 text-sm text-slate-600">
                      {s.detalles.map((d) => (
                        <li key={d} className="flex gap-2">
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 flex items-center gap-2 text-lg font-extrabold text-sun-500">
                      <Ticket aria-hidden="true" className="size-5" />
                      {s.precio}
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="nosotros"
          eyebrow="Nosotros"
          title={`¿Por qué viajar con ${NAME}?`}
          subtitle="Una comunidad de viajeros que se organiza en el grupo desde marzo de 2022."
          className="bg-brand-50"
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {razones.map((r) => (
              <li key={r.titulo}>
                <Card className="h-full border-transparent">
                  <CardContent>
                    <span className="flex size-12 items-center justify-center rounded-xl bg-sun-500/10 text-sun-500">
                      <r.icono aria-hidden="true" className="size-6" />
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
                  <Plus aria-hidden="true" className="size-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-4 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <section id="contacto" aria-labelledby="cta-titulo" className="bg-linear-to-r from-brand-600 to-sun-500 py-20 text-center text-white">
          <Container>
            <h2 id="cta-titulo" className="text-3xl font-extrabold sm:text-4xl">
              ¿Te sumas al próximo viaje?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
              Reserva tu cupo por WhatsApp al <strong>{PHONE}</strong> o síguenos en el grupo para ver las nuevas salidas.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href={WHATSAPP_URL} {...ext} size="lg" variant="secondary">
                <MessageCircle aria-hidden="true" className="size-5" />
                Escribir por WhatsApp
              </ButtonLink>
              <ButtonLink href={GROUP_URL} {...ext} size="lg" variant="outline">
                Únete al grupo
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>

      <footer className="bg-slate-900 py-14 text-slate-300">
        <Container className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 text-xl font-extrabold text-white">
              <Bus aria-hidden="true" className="size-6" />
              {NAME}
            </p>
            <p className="mt-3 text-sm">Viajes de turismo a lo largo de Chile. Grupo público de Facebook creado en marzo de 2022.</p>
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
            </ul>
          </nav>
          <div>
            <p className="font-semibold text-white">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={WHATSAPP_URL} {...ext} className="flex items-center gap-2 hover:text-white">
                  <MessageCircle aria-hidden="true" className="size-4" />
                  WhatsApp: {PHONE}
                </a>
              </li>
              <li>
                <a href={GROUP_URL} {...ext} className="flex items-center gap-2 hover:text-white">
                  <Users aria-hidden="true" className="size-4" />
                  Grupo de Facebook
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-slate-400">Foto de portada: publicada por el grupo {NAME} en Facebook.</p>
          </div>
        </Container>
        <Container className="mt-12 border-t border-slate-800 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} {NAME}. Sitio no afiliado a Meta Platforms, Inc.
        </Container>
      </footer>
    </>
  );
}
