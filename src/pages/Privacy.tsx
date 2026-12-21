import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Typography } from '../components/ui/Typography';
import { useAmberDot } from '../hooks/useAmberDot';
import { contactEmail } from '../lib/contact';
import { PHONE_MAX_WIDTH } from '../lib/tekentafel';
import { hairline, raster } from '../lib/raster';
import { cn } from '../lib/utils';

// Running text, links underlined so they read as links without colour.
const prose =
  'max-w-xl flex flex-col gap-6 text-base leading-relaxed tracking-wide-sm text-slate-700 dark:text-slate-300 text-pretty [&_a]:underline [&_a]:underline-offset-4';

const PHONE = `(max-width: ${PHONE_MAX_WIDTH - 1}px)`;

/**
 * What the site and Studio Kopwerk keep about you, as short as the AVG allows. Set like Aanpak: each part a row on
 * the site's grid with a hairline above, the conclusion on the left and its explanation on the right.
 * On wider screens the K's vertex would land on the first heading, so the amber dot rests in the margin beside
 * the eyebrow; on phones it stays on the vertex, in the gap below the intro. The footer takes it from there.
 */
export function Privacy() {
  const intro = useRef<HTMLSpanElement | null>(null);
  const [phone, setPhone] = useState(false);

  useAmberDot(() => (phone ? null : intro.current), phone, true);

  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <main id="inhoud" className="relative z-10 w-full max-w-7xl mx-auto pl-14 pr-6 sm:px-10 flex-1 pt-6 sm:pt-12 pb-8 motion-safe:animate-rise [--rise-from:16px]">
      <div className="sm:pl-14 flex flex-col gap-4 sm:gap-5">
        <Typography variant="eyebrow" as="p" className="relative">
          <span
            ref={intro}
            aria-hidden="true"
            className="absolute -left-8 sm:-left-10 top-[calc(0.5lh-0.4375rem)] size-3.5"
          />
          Privacy
        </Typography>
        <h1
          tabIndex={-1}
          className="font-display font-normal text-4xl sm:text-6xl md:text-7xl tracking-display leading-[1.05] text-slate-900 dark:text-white text-balance outline-none"
        >
          Wat ik bewaar
        </h1>
        <Typography variant="lead" className="max-w-xl text-xl sm:text-2xl md:text-2xl lg:text-2xl text-pretty">
          Zo weinig mogelijk. Deze site volgt je niet.
        </Typography>
      </div>

      {/* The gap where the background's K has its vertex on phones (read by AbstractBackground) */}
      <div data-tekentafel-vertex aria-hidden="true" className="h-28 sm:h-12 shrink-0" />

      <Part id="site" title="Als je rondkijkt">
        <p>Ik gebruik geen volgcookies, tel geen bezoekers en toon geen advertenties. De voorbeelden werken in je browser. Verander je bijvoorbeeld het aantal mensen in de offerte, dan krijg ik die keuze niet te zien. Je hoeft nergens je naam of mailadres in te vullen.</p>
        <p>Er laadt niets van andere partijen: ook de lettertypen staan op dezelfde server als de site.</p>
        <p>Kies je voor een lichte of donkere weergave? Je browser onthoudt die keuze op je apparaat.</p>
      </Part>

      <Part id="mail" title="Als je me mailt">
        <p>De mailknop opent je eigen mailprogramma. Pas als je de mail verstuurt, ontvang ik je naam, je mailadres en wat je schrijft. Ik gebruik die gegevens om je vraag te beantwoorden en een eventuele opdracht uit te voeren.</p>
        <p>Komt er geen opdracht, dan verwijder ik je mail uiterlijk een jaar na ons laatste contact. Mail die bij een opdracht hoort, bewaar ik zeven jaar.</p>
      </Part>

      <Part id="microsoft" title="Waar je gegevens terechtkomen">
        <p>De website draait op Microsoft Azure. Om de pagina te tonen ontvangt de server je IP-adres, informatie over je browser en de pagina die je opvraagt. Voor mijn mail gebruik ik Microsoft 365. Microsoft verwerkt die gegevens alleen voor mij.</p>
      </Part>

      <Part id="ai" title="De AI die ik gebruik, traint niet met je gegevens">
        <p>Ik gebruik ChatGPT van OpenAI, Gemini van Google, Claude van Anthropic en AI van Microsoft. Ze helpen me bijvoorbeeld bij het uitwerken van een ontwerp of het schrijven van een eerste antwoord op een mail.</p>
        <p>Geen van deze diensten traint zijn AI met je gegevens. Ze verwerken je gegevens alleen voor mij.</p>
        <p>Gebruik ik AI om je mail te beantwoorden, dan verwerkt de aanbieder de inhoud van je bericht, onder dezelfde afspraken. Ik lees je mail zelf en controleer het antwoord voordat ik het verstuur.</p>
        <p>Voor een proefversie gebruik ik verzonnen gegevens. Stuur me een voorbeeld zonder namen of andere herkenbare gegevens van je klanten. Ik verkoop je gegevens niet en deel ze alleen met de diensten op deze pagina.</p>
      </Part>

      <Part id="rechten" title="Inzien, aanpassen of verwijderen">
        <p>
          Wil je weten wat ik van je heb, iets laten aanpassen of alles laten verwijderen? Mail naar{' '}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Je hoort binnen een maand van me.
        </p>
        <p>
          Kom je er met mij niet uit, dan kun je een klacht indienen bij de{' '}
          <a href="https://autoriteitpersoonsgegevens.nl">Autoriteit Persoonsgegevens</a>.
        </p>
        <p className="text-sm text-subtle dark:text-slate-400">
          Studio Kopwerk, Oosterweg 24, 9751 PH Haren Gn. Bijgewerkt op 21 december 2026.
        </p>
      </Part>
    </main>
  );
}

// A row on the grid, as on Aanpak: the conclusion on the left, its explanation on the right, a hairline above.
function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={cn('py-10 sm:py-16 sm:ml-14 border-t', hairline, raster)}>
      <Typography variant="h2" id={id} className="text-balance">
        {title}
      </Typography>
      <div className={prose}>{children}</div>
    </section>
  );
}
