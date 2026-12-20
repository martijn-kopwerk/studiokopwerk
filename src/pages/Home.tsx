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
const STOP = { knelt: 0, martijn: 1, werkwijze: 2 } as const;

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
      {/* The visitor's question leads. Projects have their own page and are never selected here automatically. */}
      <section
        aria-labelledby="hero-title"
        className="sm:pl-14 pt-8 sm:pt-16 lg:pt-20 pb-12 sm:pb-20 grid lg:grid-cols-2 items-center gap-10 lg:gap-14"
      >
        <div className="flex flex-col min-w-0 items-start text-left">
          <div className="w-full max-w-4xl flex flex-col items-start gap-5 sm:gap-6 motion-safe:animate-rise [--rise-from:12px]">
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
            {/* What you can ask for: the solution as a proefversie you try yourself, made with AI. */}
            <div className="flex flex-col items-start gap-3 sm:gap-4">
              <Typography
                variant="lead"
                className="max-w-2xl text-xl sm:text-2xl md:text-2xl lg:text-2xl leading-snug text-pretty text-slate-800 dark:text-slate-200"
              >
                Je weet dat iets slimmer kan. Maar hoe dan?
              </Typography>
              <Typography variant="sublead" className="max-w-2xl text-pretty">
                Laat me zien hoe je werkt. Of je nu een duidelijkere website wilt, een prettiger portaal of minder wilt overtypen, ik maak met AI een proefversie die je zelf kunt proberen.
              </Typography>
            </div>
          </div>

          {/* The gap where the background's K has its vertex on phones (read by AbstractBackground) */}
          <div data-tekentafel-vertex aria-hidden="true" className="self-stretch h-8 sm:h-10 shrink-0" />

          <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
            <ContactButton />
            <a href="#proberen" className="text-sm font-medium text-slate-800 dark:text-slate-200 hover:underline underline-offset-4"
              onClick={event => {
                event.preventDefault();
                const demo = document.getElementById('proberen');
                demo?.scrollIntoView({ block: 'center' });
                demo?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')?.focus({ preventScroll: true });
              }}>Probeer het zelf ↓</a>
          </div>
        </div>
        <Proefversie />
      </section>

      {/* Recognition and an explorable possibility first; then the maker and how to begin. */}
      <Block
        id="knelt"
        title="Wat wil je eenvoudiger maken?"
        media={<KnelpuntKiezer />}
        mediaSide="right"
        mediaFirst={false}
        align="start"
        zoneRef={zone(STOP.knelt)}
        markerRef={stop(STOP.knelt)}
      >
        <p>
          Vaak zit het in iets wat je al jaren zo doet. Je tikt dezelfde gegevens twee keer in. Of je legt elke week uit waar iets staat. Herken je een van deze situaties?
        </p>
      </Block>

      {projects.some(project => project.slug === 'emc') && (
        <section className="sm:ml-14 my-10 sm:my-16 max-w-2xl" aria-labelledby="xlabs">
          <Typography variant="eyebrow" as="p">Uit mijn werk voor XLABS</Typography>
          <Typography variant="h2" as="h2" id="xlabs" className="mt-3">Wat zegt zo’n score nou eigenlijk?</Typography>
          <p className={cn(prose, 'my-5')}>Als leidinggevende wil je weten waarom een score daalt. Waar lopen je mensen tegenaan? Voor XLABS maakte ik een klikbare proefversie van hun portaal, zodat ze konden testen of je dat ook zonder technische kennis kunt ontdekken.</p>
          <NextLink href="/werk">Bekijk het ontwerp voor XLABS</NextLink>
        </section>
      )}

      <Block
        id="martijn"
        title="Je spreekt altijd met mij"
        media={<Portret className="w-48 sm:w-64 lg:w-80 lg:self-center" />}
        zoneRef={zone(STOP.martijn)}
        markerRef={stop(STOP.martijn)}
      >
        <p>
          Ik ben Martijn. Een collega van me zat elke week dezelfde rapportages te maken. Ik liet de computer dat werk doen. Dat scheelde hem een dag per week.
        </p>
        <p>Ik ben opgeleid als leraar en studeerde daarna onderwijskunde. Ik ben nog steeds nieuwsgierig naar hoe mensen werken. Dus als je me mailt, wil ik vooral weten hoe het er bij jou aan toegaat.</p>
        <NextLink className="self-start" href="/over">Lees wie ik ben</NextLink>
      </Block>

      <Block
        id="werkwijze"
        title="AI maakt, jij beslist"
        display
        media={<Rondgang className="mx-auto lg:mx-0 lg:ml-auto" />}
        mediaSide="right"
        mediaFirst={false}
        zoneRef={zone(STOP.werkwijze)}
        markerRef={stop(STOP.werkwijze)}
      >
        <p>
          We kiezen samen één ding dat je wilt verbeteren. Vooraf spreken we af wat ik maak, wat het kost en wanneer je het kunt proberen.
        </p>
        <p>Jij probeert de proefversie. We kijken samen wat werkt en wat anders moet. Daarna beslis je of je verder wilt.</p>
        <p>AI helpt bij het maken. Ik bewaak de kwaliteit.</p>
        <NextLink className="self-start" href="/aanpak">Lees hoe we werken</NextLink>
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
