import {
  Bus,
  CalendarDays,
  Check,
  Droplets,
  Grape,
  MessageCircle,
  MountainSnow,
  PartyPopper,
  Phone,
  Plus,
  Soup,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "./components/ui/badge";
import { ButtonLink } from "./components/ui/button";
import { Card, CardContent, CardTitle } from "./components/ui/card";
import { Container, Section } from "./components/ui/section";
import { creditos, fotos, licenciaUrl } from "./fotos";

// Trips, prices and contact come from the organizer's own published posts (read 2026-12-31).
const NAME = "Viajes Turismo S.C.";
const PHONE = "+56 9 8697 9736";
const wa = (text: string) => `https://wa.me/56986979736?text=${encodeURIComponent(text)}`;
const WHATSAPP_URL = wa(`Hola, quiero consultar por las próximas salidas de ${NAME}.`);

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const nav = [
  ["Salidas", "#salidas"],
  ["Paseos", "#paseos"],
  ["Preguntas", "#faq"],
];

type Salida = {
  icono: LucideIcon;
  foto: keyof typeof fotos;
  tipo: string;
  titulo: string;
  fecha: string;
  precio: string;
  detalles: string[];
};

const salidas: Salida[] = [
  { icono: MountainSnow, foto: "nevados", tipo: "Nieve", titulo: "Nevados de Chillán", fecha: "4 de julio de 2026", precio: "$20.000", detalles: ["Salida a las 6:30 AM", "Salida desde CV Alto"] },
  { icono: Soup, foto: "estofado", tipo: "Fiesta costumbrista", titulo: "Estofado de San Juan, Santa Juana", fecha: "27 de junio de 2026", precio: "Precio por confirmar", detalles: ["Reservas por teléfono o WhatsApp"] },
  { icono: Droplets, foto: "termas", tipo: "Termas", titulo: "Termas de Manquecura", fecha: "Salida el 5 de junio de 2026", precio: "$160.000 por persona", detalles: ["Incluye hospedaje, alimentación y termas"] },
  { icono: Grape, foto: "vendimia", tipo: "Fiesta costumbrista", titulo: "Fiesta de la Vendimia en Guarilihue", fecha: "Abril de 2026", precio: "$12.000 el pasaje", detalles: ["Artistas: Illapu", "Salida sábado a las 10:00 desde CV"] },
  { icono: Wine, foto: "chicha", tipo: "Fiesta costumbrista", titulo: "Fiesta de la Chicha en Florida", fecha: "4 de abril de 2026", precio: "$10.000 el pasaje", detalles: ["Salida 10:00 AM desde Lirquén", "Retorno 8:00 PM"] },
  { icono: Droplets, foto: "termas", tipo: "Termas", titulo: "Termas de Manquecura", fecha: "22 al 24 de agosto de 2025", precio: "$140.000", detalles: ["Una noche de estadía, dos almuerzos y una cena bailable", "Se repitió en septiembre de 2025"] },
];

const paseos: { foto: keyof typeof fotos; texto: string; grande?: boolean }[] = [
  { foto: "sur", texto: "Lagos y volcanes del sur", grande: true },
  { foto: "viajeros", texto: "Viajando juntos" },
  { foto: "campo", texto: "Campo chileno" },
  { foto: "termas", texto: "Termas" },
  { foto: "vendimia", texto: "Viñedos y vendimia" },
];

const razones = [
  { icono: Bus, titulo: "En bus de turismo", texto: "Viajas cómodo y sin preocuparte de manejar ni estacionar." },
  { icono: PartyPopper, titulo: "Fiestas costumbristas", texto: "Fiesta de la Chicha, Fiesta de la Vendimia, Estofado de San Juan y más." },
  { icono: Droplets, titulo: "Termas y nieve", texto: "Escapadas con alojamiento y comidas incluidas." },
  { icono: MessageCircle, titulo: "Reserva por WhatsApp", texto: `Consulta fechas, cupos y precios al ${PHONE}.` },
];

const faqs = [
  { q: "¿Cómo reservo un viaje?", a: `Escríbenos por WhatsApp al ${PHONE} con el viaje que te interesa y te confirmamos cupos y forma de pago.` },
  { q: "¿Desde dónde salen los viajes?", a: "Depende de cada salida. En los últimos viajes, las salidas han sido desde Lirquén y desde CV Alto." },
  { q: "¿Cuánto cuestan?", a: "Los pasajes a fiestas costumbristas han costado entre $10.000 y $12.000, la nieve $20.000 y las escapadas a termas con alojamiento y comidas entre $140.000 y $160.000 por persona." },
  { q: "¿Cómo me entero de las próximas salidas?", a: "Escríbenos por WhatsApp y te contamos qué viajes vienen, con fechas y precios." },
];

function Ticket({ s }: { s: Salida }) {
  const foto = fotos[s.foto];
  return (
    <Card className="relative flex h-full flex-col border-0 shadow-[0_1px_0_rgb(16_36_27/0.08),0_12px_30px_-18px_rgb(16_36_27/0.45)]">
      <div className="relative h-48">
        <img src={foto.src} alt={foto.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-brand-900/90 via-brand-900/35 to-brand-900/10" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-4 text-white">
          <s.icono aria-hidden="true" className="size-8" strokeWidth={1.75} />
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            <CalendarDays aria-hidden="true" className="size-4" />
            {s.fecha}
          </span>
        </div>
      </div>
      <CardContent className="flex flex-1 flex-col">
        <Badge className="self-start">{s.tipo}</Badge>
        <CardTitle className="display mt-3 text-2xl">{s.titulo}</CardTitle>
        <ul className="mt-3 flex-1 space-y-1.5 text-sm text-slate-600">
          {s.detalles.map((d) => (
            <li key={d} className="flex gap-2">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-500" />
              {d}
            </li>
          ))}
        </ul>
      </CardContent>
      {/* Perforated tear line: the card is a bus ticket, the stub holds the fare. */}
      <div aria-hidden="true" className="relative mx-6 border-t-2 border-dashed border-slate-200">
        <span className="absolute -left-9 -top-3 size-6 rounded-full bg-niebla" />
        <span className="absolute -right-9 -top-3 size-6 rounded-full bg-niebla" />
      </div>
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <p className="display text-2xl text-copihue">{s.precio}</p>
        <a
          href={wa(`Hola, quiero consultar por el viaje "${s.titulo}".`)}
          {...ext}
          className="inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-brand-600 hover:text-brand-900 hover:underline"
        >
          <MessageCircle aria-hidden="true" className="size-4" />
          Consultar
        </a>
      </div>
    </Card>
  );
}

export default function App() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-2">
        Saltar al contenido
      </a>

      <header className="absolute inset-x-0 top-0 z-20">
        <Container className="flex h-20 items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-2 text-lg font-bold text-white">
            <Bus aria-hidden="true" className="size-6 text-sun-400" />
            {NAME}
          </a>
          <nav aria-label="Principal" className="hidden gap-8 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-white/85 hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <ButtonLink href={WHATSAPP_URL} {...ext} size="sm" aria-label="Reservar por WhatsApp">
            <MessageCircle aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Reservar</span>
          </ButtonLink>
        </Container>
      </header>

      <main id="contenido">
        <section aria-labelledby="hero-titulo" className="relative isolate flex min-h-[92vh] items-end overflow-hidden bg-brand-900 text-white">
          <img
            src={fotos.portada.src}
            alt={fotos.portada.alt}
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-tr from-brand-900 via-brand-900/70 to-brand-900/10" />
          <Container className="pb-20 pt-40 sm:pb-28">
            <h1 id="hero-titulo" className="display max-w-4xl text-6xl sm:text-8xl lg:text-9xl">
              <span className="rise block">Viajes de turismo</span>
              <span className="rise block text-sun-400 [animation-delay:120ms]">a lo largo de Chile</span>
            </h1>
            <p className="rise mt-8 max-w-xl text-lg text-white/85 [animation-delay:240ms] sm:text-xl">
              Paseos en bus a fiestas costumbristas, termas y nieve, con salida desde Lirquén y CV Alto. Pasajes desde $10.000.
            </p>
            <div className="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:360ms]">
              <ButtonLink href={WHATSAPP_URL} {...ext} size="lg">
                <MessageCircle aria-hidden="true" className="size-5" />
                Reservar por WhatsApp
              </ButtonLink>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-2 font-semibold text-white/90 hover:text-white">
                <Phone aria-hidden="true" className="size-5 text-sun-400" />
                {PHONE}
              </a>
            </div>
          </Container>
        </section>

        <Section
          id="salidas"
          title="Salidas recientes"
          subtitle="Estos son los últimos viajes que hemos hecho. Escríbenos para conocer las próximas fechas y precios."
          className="bg-niebla text-ink"
        >
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {salidas.map((s) => (
              <li key={s.titulo + s.fecha}>
                <Ticket s={s} />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="paseos" title="Así son nuestros paseos" subtitle="Viajamos en bus de turismo por el centro y sur de Chile, siempre acompañados." className="bg-white text-ink">
          <ul className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4">
            {paseos.map((p) => {
              const f = fotos[p.foto];
              return (
                <li key={p.foto} className={p.grande ? "col-span-2 row-span-2" : ""}>
                  <figure className="relative h-full overflow-hidden rounded-xl bg-brand-100">
                    <img src={f.src} alt={f.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-900/85 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
                      {p.texto}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="nosotros" title="Por qué viajar con nosotros" className="bg-brand-900 text-white">
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {razones.map((r) => (
              <li key={r.titulo}>
                <r.icono aria-hidden="true" className="size-8 text-sun-400" strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-bold">{r.titulo}</h3>
                <p className="mt-2 text-white/75">{r.texto}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="faq" title="Preguntas frecuentes" className="bg-niebla text-ink">
          <div className="max-w-3xl divide-y divide-slate-300 border-y border-slate-300">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {f.q}
                  <Plus aria-hidden="true" className="size-5 shrink-0 text-brand-600 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <section id="contacto" aria-labelledby="cta-titulo" className="bg-sun-400 py-20 text-brand-900">
          <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 id="cta-titulo" className="display text-5xl sm:text-7xl">
                ¿Te sumas al próximo viaje?
              </h2>
              <p className="mt-4 max-w-xl text-lg">
                Reserva tu cupo por WhatsApp al <strong>{PHONE}</strong>.
              </p>
            </div>
            <ButtonLink href={WHATSAPP_URL} {...ext} size="lg" variant="dark" className="shrink-0">
              <MessageCircle aria-hidden="true" className="size-5" />
              Escribir por WhatsApp
            </ButtonLink>
          </Container>
        </section>
      </main>

      <footer className="bg-brand-900 py-14 text-white/75">
        <Container className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 text-lg font-bold text-white">
              <Bus aria-hidden="true" className="size-6 text-sun-400" />
              {NAME}
            </p>
            <p className="mt-3 text-sm">Viajes de turismo a lo largo de Chile. Paseos en bus a fiestas costumbristas, termas y nieve.</p>
          </div>
          <div>
            <p className="font-semibold text-white">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={WHATSAPP_URL} {...ext} className="flex items-center gap-2 hover:text-white">
                  <MessageCircle aria-hidden="true" className="size-4" />
                  WhatsApp {PHONE}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
                  <Phone aria-hidden="true" className="size-4" />
                  Llamar al {PHONE}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Créditos de fotos</p>
            <ul className="mt-3 space-y-1 text-xs text-white/60">
              {creditos.map((c) => (
                <li key={c.que}>
                  {c.url ? (
                    <a href={c.url} {...ext} className="underline decoration-white/30 hover:text-white">
                      {c.que}
                    </a>
                  ) : (
                    c.que
                  )}
                  : {c.autor}
                  {c.licencia && (
                    <>
                      ,{" "}
                      <a href={licenciaUrl(c.licencia)} {...ext} className="underline decoration-white/30 hover:text-white">
                        {c.licencia}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <Container className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">
          © {new Date().getFullYear()} {NAME}
        </Container>
      </footer>
    </>
  );
}
