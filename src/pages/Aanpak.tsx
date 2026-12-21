import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'wouter';
import { Typography } from '../components/ui/Typography';
import { Rondgang } from '../components/Rondgang';
import { useAmberDot } from '../hooks/useAmberDot';
import { useReadingStops } from '../hooks/useReadingStops';

import { projects } from '../lib/projects';
import { PHONE_MAX_WIDTH } from '../lib/tekentafel';
import { hairline, raster } from '../lib/raster';
import { cn } from '../lib/utils';

// The stops the amber dot travels past while you read, in document order.
const STOP = { verloop: 0, training: 1, vragen: 2, werkwijze: 3, waarom: 4 } as const;

// How an opdracht goes, in the order it happens.
const stappen: [string, ReactNode][] = [
  ['Laat eens zien hoe je het nu doet', 'Het eerste gesprek is vrijblijvend. Online of bij jou op de zaak. Laat me bijvoorbeeld zien hoe je van een mail een offerte maakt. Laat de gegevens van je klant daarbij weg.'],
  [
    'We spreken af wat ik oplever',
    'Wil je straks vanuit je mailbox een offerte kunnen maken? Of wil je eerst alleen het idee testen? We spreken vooraf af wat ik maak en wat het kost. In mijn offerte staan ook de planning en wat je bij de overdracht krijgt.',
  ],
  [
    'Zelf proberen en samen bijstellen',
    'Na je akkoord maak ik een proefversie met verzonnen gegevens. Probeer bijvoorbeeld eens wat er gebeurt als je bij een lunchbestelling van 18 naar 21 personen gaat. Rekent de offerte dan ook de extra bezorgkosten mee?',
  ],
  [
    'Ik bouw het af en lever het op',
    'Bij een volledige opdracht verwerk ik je opmerkingen, bouw ik de afgesproken functies en testen we samen of alles werkt. Bij de oplevering laat ik zien hoe je ermee aan de slag gaat.',
  ],
];

// What a reader still wants to know before mailing, answered in a sentence or two each.
const vragen: [string, ReactNode][] = [
  [
    'Waarom eerst een proefversie?',
    'Je merkt pas of iets logisch is als je het gebruikt. Laat bijvoorbeeld een klant een factuur opzoeken in een proefversie van je portaal. Als die op een andere plek zoekt dan we dachten, kunnen we het ontwerp nog makkelijk aanpassen.',
  ],
  [
    'Moet ik verstand hebben van AI?',
    'Nee. Vertel me wat je wilt verbeteren of laat zien hoe je nu werkt. Dan kijken we samen wat je verder helpt en of AI daar iets aan toevoegt.',
  ],
  [
    'Wat gebeurt er met mijn gegevens?',
    <>
      Voor de proefversie gebruik ik verzonnen gegevens. Wil je later met echte klantgegevens werken? Dan bespreken we eerst wat daarvoor nodig is. De AI die ik gebruik, traint er niet mee. Hoe ik met je mail en met AI omga, lees je bij{' '}
      <Link href="/privacy" className="underline underline-offset-4">
        privacy
      </Link>
      .
    </>,
  ],
  [
    'Wanneer kan ik ermee werken?',
    'In de offerte staat de planning. Daarin lees je wanneer je de proefversie kunt proberen en wanneer ik het afgesproken werk oplever.',
  ],
  [
    'Wat krijg ik bij de overdracht?',
    'Dat spreken we vooraf af en zetten we in de offerte. Daarin staat welke bestanden je krijgt, of de code erbij hoort en waarmee je daarna verder kunt.',
  ],
  [
    'Kan ik ook alleen een proefversie laten maken?',
    'Ja. Spreken we alleen een proefversie af, dan stopt de opdracht daar. Jij kiest of je verder wilt. Wil je dat ik het afbouw? Dan spreken we eerst af wat er nog nodig is en wat dat kost. Je kunt ook je eigen ontwikkelaar inschakelen.',
  ],
];

const PHONE = `(max-width: ${PHONE_MAX_WIDTH - 1}px)`;

// Running text.
const prose = 'text-base leading-relaxed tracking-wide-sm text-slate-700 dark:text-slate-300 text-pretty';

// A dot target beside a line of text, in the left margin: on the K's stem on phones, in the gutter on wider screens.
const marker = 'absolute -left-8 sm:-left-10 top-[calc(0.5lh-0.4375rem)] size-3.5';

/**
 * Hoe Studio Kopwerk werkt, as a short walk in the reader's order: how an opdracht goes, the questions left before
 * you mail and how we work (the werkwijze). Where it pinches
 * is on Begin, so it isn't repeated here. Each chapter is a row on the site's grid
 * (src/lib/raster.ts) with a hairline above, and every list uses the same row style. The amber dot keeps pace with the reader down the margin, from chapter to chapter,
 * ending beside the call to action. It never leaves that reading line here, and the page reads the same without it.
 */
export function Aanpak() {
  const { active, markers, zone, stop } = useReadingStops();
  const intro = useRef<HTMLSpanElement | null>(null);
  const [phone, setPhone] = useState(false);

  // Before the first chapter the dot rests beside the eyebrow; on phones it stays on the K's vertex, in the gap below the intro.
  useAmberDot(
    () => (active !== null ? (markers.current[active] ?? null) : phone ? null : intro.current),
    `${active}-${phone}`,
    true,
    false,
    // The loop in "Hoe we werken" has its own dot: the reading dot steps aside while that chapter is read
    active === STOP.werkwijze
  );

  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <main id="inhoud" className="relative z-10 w-full max-w-7xl mx-auto pl-14 pr-6 sm:px-10 flex-1 pt-6 sm:pt-12 pb-8 motion-safe:animate-rise [--rise-from:16px]">
      {/* Eyebrow, title and lead stacked on the text line, as the design system's hero */}
      <div className="sm:pl-14 flex flex-col gap-4 sm:gap-5">
        <Typography variant="eyebrow" as="p" className="relative">
          <span ref={intro} aria-hidden="true" className={marker} />
          Aanpak
        </Typography>
        <h1
          tabIndex={-1}
          className="font-display font-normal text-4xl sm:text-6xl md:text-7xl tracking-display leading-[1.05] text-slate-900 dark:text-white text-balance outline-none"
        >
          Zo werken we samen
        </h1>
        <Typography variant="lead" className="max-w-xl text-xl sm:text-2xl md:text-2xl lg:text-2xl text-pretty">
          Wil je iets laten bouwen of wil je met je team beter leren werken met AI? We beginnen met wat je nu veel tijd kost.
        </Typography>
      </div>

      {/* The gap where the background's K has its vertex on phones (read by AbstractBackground) */}
      <div data-tekentafel-vertex aria-hidden="true" className="h-12 sm:h-12 shrink-0" />

      <div className="sm:ml-14 mb-8 text-slate-800 dark:text-slate-200">
        <a href="#ai-training" className="inline-flex items-center min-h-11 underline underline-offset-4">Direct naar AI-hulp en training ↓</a>
      </div>
      <Chapter
        id="verloop"
        number="01"
        label="Zo verloopt het"
        title="Van je vraag tot de oplevering"
        zoneRef={zone(STOP.verloop)}
        markerRef={stop(STOP.verloop)}
      >
        {/* A real sequence, so a numbered list: the talk, choosing what pinches, the proefversie, finishing it */}
        <ol className="flex flex-col">
          {stappen.map(([kop, tekst], index) => (
            <li key={kop} className={`grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-5 border-t ${hairline} first:border-t-0 first:pt-0`}>
              <span className="font-display font-semibold text-sm leading-relaxed text-slate-900 dark:text-white">
                {index + 1}
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-medium text-slate-900 dark:text-white">{kop}</span>
                <span>{tekst}</span>
              </span>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter
        id="ai-training"
        number="02"
        label="AI-hulp en training"
        title="Wat wil je morgen anders doen?"
        zoneRef={zone(STOP.training)}
        markerRef={stop(STOP.training)}
      >
        <p>Misschien gebruik je ChatGPT of Gemini al, maar kost het verbeteren van een antwoord je net zoveel tijd als zelf schrijven. Ik kijk met je mee. Samen maken we een instructie die past bij jouw werk en testen we die op een tweede voorbeeld.</p>
        <p>Wil je met je team oefenen? In een training pakken we bijvoorbeeld een verzonnen overlegverslag. In tweetallen haal je de afspraken eruit. Daarna laat je AI hetzelfde doen. Wie heeft welke taak op zich genomen? En stond die deadline er eigenlijk wel?</p>
        <p>We bespreken welke gegevens je weglaat en wat je zelf controleert. Aan het eind heb je een werkwijze die je bij het volgende overleg kunt gebruiken. Een training kun je ook los boeken.</p>
        <a href="mailto:hallo@studiokopwerk.nl?subject=AI-hulp%20of%20training" className="self-start underline underline-offset-4">Mail me over AI-hulp of een training</a>
      </Chapter>

      <Chapter
        id="vragen"
        number="03"
        label="Vragen"
        title="Wat je wilt weten voor je mailt"
        zoneRef={zone(STOP.vragen)}
        markerRef={stop(STOP.vragen)}
      >
        <dl className="flex flex-col">
          {vragen.map(([vraag, antwoord]) => (
            <div key={vraag} className={`flex flex-col gap-1 py-5 border-t ${hairline} first:border-t-0 first:pt-0`}>
              <dt className="font-medium text-slate-900 dark:text-white">{vraag}</dt>
              <dd>{antwoord}</dd>
            </div>
          ))}
        </dl>
      </Chapter>

      <Chapter
        id="werkwijze"
        number="04"
        label="Hoe we werken"
        title="AI maakt, jij beslist"
        zoneRef={zone(STOP.werkwijze)}
        markerRef={stop(STOP.werkwijze)}
      >
        <p>
          Ik gebruik AI om verschillende ontwerpen uit te proberen en om code te schrijven. Ik bepaal hoe de onderdelen samenwerken en controleer of ze doen wat we hebben afgesproken.
        </p>
        {/* The werkwijze as the design system's Loop: three steps that go round, amber where you decide */}
        <Rondgang className="my-4" />
        {/* The proof that it works, linked once /werk exists (see routes.tsx) */}
        <p>
          {projects.length > 0 ? (
            <>
              Benieuwd hoe dat uitpakt? Bekijk{' '}
              <Link href="/werk" className="underline underline-offset-4">
                wat ik heb gemaakt
              </Link>
              .
            </>
          ) : (
            'Zo gaat elke opdracht. Ook deze site is zo gemaakt.'
          )}
        </p>
      </Chapter>

      {/* The visie from the positionering, as written (design system: Aanpak ends with "Waarom zo") */}
      <Chapter
        id="waarom"
        number="05"
        label="Waarom zo"
        title="Techniek is pas goed als mensen er beter van worden"
        zoneRef={zone(STOP.waarom)}
        markerRef={stop(STOP.waarom)}
      >
        <p>Iets maken is nog nooit zo makkelijk geweest. Een tekst, een programma, een eerste versie: met AI staat het er in een middag.</p>
        <p>Toch wordt het werk daar niet vanzelf beter van, zeker niet voor de mensen die ermee moeten werken. Er komen meer schermen en meer stappen bij. Mensen passen zich aan de techniek aan.</p>
        <p>Volgens ons hoort het andersom: techniek moet het werk rustiger, duidelijker en fijner maken. Het echte werk is zien wat ertoe doet en de rest durven weglaten. Dat zie je het snelst door het te maken, samen met de mensen voor wie het is.</p>
      </Chapter>

    </main>
  );
}

// A chapter is a row on the grid, as the design system sets a document: the conclusion on the left, its
// explanation on the right, a hairline above. On phones the two stack.
function Chapter({
  id,
  number,
  label,
  title,
  zoneRef,
  markerRef,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
  zoneRef: (el: HTMLElement | null) => void;
  markerRef: (el: HTMLElement | null) => void;
  children: ReactNode;
}) {
  return (
    <section
      ref={zoneRef}
      aria-labelledby={id}
      className={`py-10 sm:py-16 sm:ml-14 border-t ${hairline} ${raster} kopwerk-reveal`}
    >
      <div className="flex flex-col gap-5">
        <p className="relative flex items-baseline gap-4 text-sm font-medium text-subtle dark:text-slate-400">
          <span ref={markerRef} aria-hidden="true" className={marker} />
          <span className="font-display font-semibold text-sm text-slate-900 dark:text-white">{number}</span>
          {label}
        </p>
        <Typography variant="h2" id={id} className="text-balance scroll-mt-24">
          {title}
        </Typography>
      </div>
      <div className={cn('max-w-xl flex flex-col gap-6', prose)}>{children}</div>
    </section>
  );
}
