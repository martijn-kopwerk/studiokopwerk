import { OpenUitnodiging } from '../components/OpenUitnodiging';
import { Link } from 'wouter';
import { Icon } from '../components/ui/Icon';
import { Proefversie } from '../components/Proefversie';
import { projects } from '../lib/projects';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Typography } from '../components/ui/Typography';
import { NextLink } from '../components/ui/NextLink';
import { ContactButton } from '../components/ContactButton';
import { KnelpuntKiezer } from '../components/Knelpunten';
import { Portret } from '../components/Portret';
import { Rondgang } from '../components/Rondgang';
import { useAmberDot } from '../hooks/useAmberDot';
import { useReadingStops } from '../hooks/useReadingStops';
import { cn } from '../lib/utils';

// Running text.
const prose = 'text-base leading-relaxed tracking-wide-sm text-slate-700 dark:text-slate-300 text-pretty';

// A dot target beside a line of text, in the left margin: on the K's stem on phones, in the gutter on wider screens.
const marker = 'absolute -left-8 sm:-left-10 top-[calc(0.5lh-0.4375rem)] size-3.5';
// The same for a heading in a block's right column (media left, from lg): back in the block's margin, past the left
// column and the 64px gap. The block is a container, so 50cqw is half its width.
const markerRight = 'lg:left-[calc(-50cqw-4.5rem)]';

// When the dot has landed on the K's vertex (animate-dot-land: 1.9s delay, 0.8s), it flies on to the full stop.
const LANDED_MS = 2700;
const emc = projects.find(project => project.slug === 'emc');
const STOP = { knelt: 0, xlabs: 1, martijn: 2, werkwijze: 3 } as const;

/**
 * Begin is the front door and a short walk: the promise, the visitor's work, who you talk to
 * and how to begin, each a block of its own shape with one quiet way on to the page behind it, then the call to action again.
 *
 * The page's one moment (design system, "de tekentafel"): the amber dot lands on the K's vertex, then flies to the end
 * of "Zien wat wérkt" and stays there as its full stop. Screen readers hear a real full stop; before the script runs
 * the full stop is drawn in amber where the dot will land. From the first block on, the dot walks the margin from
 * block to block, as on Aanpak, and flies back to the full stop when you scroll up to the promise.
 */
export function Home() {
  const { active, markers, zone, stop } = useReadingStops();

  const punt = useRef<HTMLSpanElement | null>(null);
  // Once the script runs, the full stop is left empty for the dot; it flies in once it has landed on the vertex.
  const [leeg, setLeeg] = useState(false);
  const [geland, setGeland] = useState(false);

  useEffect(() => {
    setLeeg(true);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setGeland(true), still ? 0 : LANDED_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const inHero = active === null;
  useAmberDot(
    () => (inHero ? (geland ? punt.current : null) : (markers.current[active] ?? null)),
    `${active}-${geland}`,
    !inHero,
    inHero,
    // The loop has its own dot: while it is the block being read, the reading dot steps aside (one dot walking)
    active === STOP.werkwijze
  );

  return (
    <main id="inhoud" className="relative z-10 w-full max-w-7xl mx-auto pl-14 pr-6 sm:px-10 flex-1 pb-8">
      <section
        aria-labelledby="hero-title"
        className="sm:pl-14 pt-5 sm:pt-12 lg:pt-16 pb-6 sm:pb-14 grid lg:grid-cols-2 items-center gap-8 lg:gap-14"
      >
        <div className="flex flex-col min-w-0 items-start text-left">
          <div className="w-full max-w-4xl flex flex-col items-start gap-4 sm:gap-6 motion-safe:animate-rise [--rise-from:12px]">
            <Typography variant="eyebrow" as="p">
              Studio Kopwerk
            </Typography>
            <h1
              id="hero-title"
              tabIndex={-1}
              className="font-display font-normal text-5xl sm:text-7xl lg:text-[clamp(4.5rem,7vw,6rem)] tracking-display leading-[1.05] text-slate-900 dark:text-white text-balance outline-none"
            >
              Zien wat wérkt
              {/* The full stop is the amber dot. It stays in the text (selectable, read aloud) and is drawn by the dot. */}
              <span className="whitespace-nowrap">
                <span className="sr-only">.</span>
                <span
                  ref={punt}
                  aria-hidden="true"
                  className={cn(
                    'inline-block size-3.5 ml-[0.08em] rounded-full align-baseline transition-colors duration-300',
                    leeg ? 'bg-transparent' : 'bg-amber-500'
                  )}
                />
              </span>
            </h1>
            {/* Lead with the finished product and explain why people try it along the way. */}
            <div className="flex flex-col items-start gap-3 sm:gap-4">
              <Typography
                variant="lead"
                className="max-w-2xl text-xl sm:text-2xl md:text-2xl lg:text-2xl leading-snug text-pretty text-slate-800 dark:text-slate-200"
              >
                Je klant heeft alles al gemaild. Waarom zou je het nog een keer overtypen?
              </Typography>
              <Typography variant="sublead" className="max-w-md text-pretty">
                Ik ontwerp en bouw websites en klantportalen. Ik automatiseer terugkerend werk en geef{' '}
                <Link href="/aanpak#ai-training" className="underline decoration-amber-500 underline-offset-4">praktische AI-trainingen</Link> aan teams.
              </Typography>
            </div>
          </div>

          {/* The gap where the background's K has its vertex on phones (read by AbstractBackground) */}
          <div data-tekentafel-vertex aria-hidden="true" className="self-stretch h-8 sm:h-10 shrink-0" />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <ContactButton />
            <a href="#knelt" className="hidden sm:inline-flex items-center gap-2 min-h-11 text-sm font-medium text-slate-800 dark:text-slate-200 hover:underline underline-offset-4">
              Meer voorbeelden ↓
            </a>
          </div>
        </div>
        <Proefversie />
      </section>

      <section ref={zone(STOP.knelt)} aria-labelledby="knelt" className="sm:ml-14 py-10 sm:py-16 kopwerk-reveal">
        <Typography variant="h2" as="h2" id="knelt" className="relative text-balance scroll-mt-24">
          <span ref={stop(STOP.knelt)} aria-hidden="true" className={marker} />
          Komt dit je bekend voor?
        </Typography>
        <p className={cn(prose, 'mt-3 mb-8')}>Kies een situatie en probeer het zelf.</p>
        <KnelpuntKiezer />
        <div className="mt-10 sm:mt-14 max-w-2xl">
          <Typography variant="h2" as="h3" className="text-balance">Waar begin je met AI?</Typography>
          <p className={cn(prose, 'my-4')}>Pak de laatste mail erbij die je drie keer hebt herschreven. Wat klopte er steeds niet? Ik kijk met je mee of geef een praktische AI-training aan je team. We oefenen met taken die je morgen weer op je bord hebt.</p>
          <NextLink href="/aanpak#ai-training">Zo ziet een AI-training eruit</NextLink>
        </div>
        <OpenUitnodiging />
      </section>

      {emc && (
        <Block
          id="xlabs"
          title="Wat zegt een score van 69?"
          media={emc.media?.kind === 'beeld' && (
            <Link href="/werk#emc" aria-label="Naar de XLABS-film op Werk" className="group flex flex-col items-start gap-3">
              <img src={emc.media.image} alt={emc.media.alt} loading="lazy" decoding="async" className="aspect-[4/3] object-cover w-full rounded-2xl" />
              {/* Below the screenshot, so it doesn't cover the dashboard */}
              <span className="inline-flex items-center gap-2 rounded-lg bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-4 py-3 text-sm font-medium group-hover:bg-slate-800 dark:group-hover:bg-amber-200">
                <Icon name="play" className="text-amber-400 dark:text-amber-600" /> Bekijk de film op Werk
              </span>
            </Link>
          )}
          mediaSide="right"
          mediaFirst={false}
          zoneRef={zone(STOP.xlabs)}
          markerRef={stop(STOP.xlabs)}
        >
          <p>Stel, je medewerkers geven hun digitale werkplek 69 van de 100 punten. Komt dat door trage laptops? Of duurt het te lang voordat iemand van de helpdesk opneemt?</p>
          <p>Voor XLABS ontwierp en bouwde ik de nieuwe versie van het EMC. Een leidinggevende kan nu doorklikken en zien waar het team tegenaan loopt. In december leverde ik het portaal op.</p>
          <NextLink className="self-start" href="/werk#emc">Bekijk het werk voor XLABS</NextLink>
        </Block>
      )}

      <Block
        id="martijn"
        title="Het begon met een rapportage."
        media={<Portret className="w-56 sm:w-72 lg:w-88 lg:self-center" />}
        zoneRef={zone(STOP.martijn)}
        markerRef={stop(STOP.martijn)}
      >
        <p>Een collega van me maakte elke week dezelfde rapportages. Toen ik de computer dat werk liet doen, hield hij ineens een hele dag over.</p>
        <p>Ik ben Martijn. Ik ben opgeleid als leraar en studeerde daarna onderwijskunde. Inmiddels werk ik ruim vijftien jaar aan digitale dienstverlening.</p>
        <p>Het liefst schuif ik even bij je aan. Zodra je zegt ‘dan zet ik dit nog even in Excel’ word ik nieuwsgierig.</p>
        <NextLink className="self-start" href="/over">Meer over mij</NextLink>
      </Block>

      <Block
        id="werkwijze"
        title="Van idee tot oplevering."
        display
        media={<Rondgang className="mx-auto lg:mx-0 lg:ml-auto" />}
        mediaSide="right"
        mediaFirst={false}
        zoneRef={zone(STOP.werkwijze)}
        markerRef={stop(STOP.werkwijze)}
      >
        <p>Stel, je klant mailt dat er drie mensen extra komen lunchen. Moet je dan de hele offerte opnieuw maken?</p>
        <p>In de proefversie verander je het aantal en rekent de offerte mee. Dan zeg je ineens dat er vanaf twintig lunches een tweede bezorger mee moet. Precies daarom laat ik je zo vroeg meekijken.</p>
        <p>Ik bouw die regel in. Probeer het bovenaan deze pagina maar eens met 21 lunches. Zo werken we toe naar een eindproduct dat past bij jouw bedrijf. Vooraf spreken we af wat ik oplever en wat het kost.</p>
        <NextLink className="self-start" href="/aanpak">Zo werken we samen</NextLink>
      </Block>

    </main>
  );
}

/**
 * A block of the walk, a doorway to the page behind it. One heading per block, the conclusion: a label above it
 * would read as a second title. Each block has its own shape, so scrolling reads as separate stops rather than one
 * long table: the media sits left or right on wider screens, and on phones a block opens with its image. One block may
 * set its heading as the page's one `display` statement. No hairlines between blocks; the whitespace and the change of
 * shape separate them, and each rises into place as it scrolls into view. The heading's dot marker stays in the block's
 * margin, also when the heading sits in the right column, so the dot keeps one reading line.
 */
function Block({
  id,
  title,
  display = false,
  media,
  mediaSide = 'left',
  mediaFirst = true,
  align = 'center',
  zoneRef,
  markerRef,
  children,
}: {
  id: string;
  title: string;
  display?: boolean;
  media: ReactNode;
  mediaSide?: 'left' | 'right';
  // On phones, whether the media comes before the heading.
  mediaFirst?: boolean;
  align?: 'center' | 'start';
  zoneRef: (el: HTMLElement | null) => void;
  markerRef: (el: HTMLElement | null) => void;
  children: ReactNode;
}) {
  const aside = <div className={cn('flex flex-col', mediaSide === 'right' ? 'lg:order-last' : 'lg:order-first')}>{media}</div>;
  return (
    <section
      ref={zoneRef}
      aria-labelledby={id}
      className={cn(
        '@container py-10 sm:py-16 sm:ml-14 grid gap-8 lg:grid-cols-2 lg:gap-x-16 kopwerk-reveal',
        align === 'center' ? 'lg:items-center' : 'lg:items-start'
      )}
    >
      {mediaFirst && aside}
      <div className="flex flex-col gap-6">
        <Typography variant={display ? 'display' : 'h2'} as="h2" id={id} className="relative text-balance">
          <span
            ref={markerRef}
            aria-hidden="true"
            className={cn(marker, mediaSide === 'left' && markerRight)}
          />
          {title}
        </Typography>
        <div className={cn('max-w-xl flex flex-col gap-6', prose)}>{children}</div>
      </div>
      {!mediaFirst && aside}
    </section>
  );
}
