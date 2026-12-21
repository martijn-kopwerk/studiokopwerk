import { useId, useState } from 'react';
import { Icon } from './ui/Icon';
import { KnelpuntSchets, type SchetsNaam } from './KnelpuntSchets';
import { mailtoHref } from '../lib/contact';
import { hairline } from '../lib/raster';
import { cn } from '../lib/utils';

interface Knelpunt {
  knelt: string;
  label: string;
  maken: string;
  aanpak: string;
  schets: SchetsNaam;
}

// Illustrative situations in the visitor’s own words. Only the short label goes in the subject.
export const knelpunten: Knelpunt[] = [
  {
    knelt: 'Net de planning rondgestuurd. Belt er een monteur dat hij ziek is.',
    label: 'De planning bijhouden',
    maken: 'Wie kan de klus van morgen overnemen?',
    aanpak: 'Ik zou beginnen met één werkbon. Je ziet wie er in de buurt nog tijd heeft. Kies je een collega, dan staat de klus meteen in de juiste planning.',
    schets: 'werkoverzicht',
  },
  {
    knelt: 'Voor een nieuwe offerte kopieer ik een oude. Laatst stond de vorige klant er nog in.',
    label: 'Offertes maken',
    maken: 'Begin met de aanvraag van deze klant.',
    aanpak: 'De naam en de maten komen uit de mail. De prijs komt uit je eigen prijslijst. Ontbreekt er iets? Dan kun je meteen een vraag klaarzetten.',
    schets: 'offerte',
  },
  {
    knelt: 'AI schrijft een keurige mail. Alleen zou ik het zelf nooit zo zeggen.',
    label: 'AI-hulp of een training voor mijn team',
    maken: 'Hoe zou je het aan de telefoon zeggen?',
    aanpak: 'In een training vergelijken we jouw woorden met het antwoord van AI. Daarna maken we een korte schrijfinstructie die je bij je volgende mail weer kunt gebruiken.',
    schets: 'schrijven',
  },
  {
    knelt: 'Klanten bellen me voor een kopie van een factuur. Die staat al in het portaal.',
    label: 'Facturen terugvinden',
    maken: 'Zet de laatste factuur op het eerste scherm.',
    aanpak: 'Je klant logt in en kan de factuur direct downloaden. Ik zou een paar klanten vragen om ook die van vorige maand op te zoeken. Lukt dat zonder uitleg?',
    schets: 'portaal',
  },
  {
    knelt: 'Op mijn site staan alleen complete badkamers. Ik vervang ook gewoon een douchecabine.',
    label: 'Welke klussen we aannemen',
    maken: 'Laat de kleine klussen ook zien.',
    aanpak: 'Zet op je site een losse douche naast een complete badkamer. Bij elke klus laat je zien wat je doet en wat je nodig hebt om een prijs te kunnen geven.',
    schets: 'website',
  },
  {
    knelt: 'Mijn klant hangt aan de lijn. Komt die bank nou de vijfde of de twaalfde?',
    label: 'Levertijden opzoeken',
    maken: 'De leverdatum staat bij de bestelling.',
    aanpak: 'Je ziet welke datum de leverancier heeft bevestigd en wat eerder nog een schatting was. Wil je het even nalezen? De mail staat erbij.',
    schets: 'plek',
  },
];

function Uitwerking({ item }: { item: Knelpunt }) {
  return (
    <div className="flex flex-col items-start gap-4 motion-safe:animate-rise [--rise-from:6px] [animation-duration:0.4s]">
      <h3 className="font-display font-medium text-2xl sm:text-3xl tracking-heading leading-tight text-balance">{item.maken}</h3>
      <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">{item.aanpak}</p>
      <KnelpuntSchets naam={item.schets} />
      <a href={mailtoHref(item.label)} className="inline-flex items-center gap-2 min-h-11 text-sm font-medium underline underline-offset-4 decoration-slate-400 hover:decoration-2">
        Vertel het in een mail <Icon name="arrow-up-right" />
      </a>
    </div>
  );
}

export function KnelpuntKiezer() {
  const [selected, select] = useState(0);
  const id = useId();
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 text-slate-900 dark:text-white">
      {/* The list lies on the drafting table like a sheet: the K's lines run behind it, not through the text */}
      <div className="relative bg-slate-50/90 dark:bg-kopwerk-dark/90">
        <div className="hidden lg:block">
          {knelpunten.map((item, index) => (
            <button type="button" key={item.schets} aria-pressed={selected === index} aria-controls={id}
              onClick={() => select(index)}
              className={cn('group w-full flex items-center gap-4 border-t last:border-b py-6 text-left text-lg leading-snug text-pretty transition-colors', hairline,
                selected === index ? 'font-medium' : 'text-subtle dark:text-slate-400 hover:text-slate-900 dark:hover:text-white')}>
              <span className={cn('shrink-0 size-3.5 rounded-full border', selected === index ? 'bg-amber-500 border-amber-500' : 'border-slate-400')} />
              <span className="flex-1">{item.knelt}</span>
              <Icon name="arrow-right" className={cn('size-5', selected !== index && 'opacity-0 group-hover:opacity-100')} />
            </button>
          ))}
        </div>
        {/* Native disclosures keep each explanation next to its question on narrow screens. */}
        <div className="lg:hidden">
          {knelpunten.map(item => (
            <details key={item.schets} className={cn('group border-t last:border-b', hairline)}>
              <summary className="list-none flex items-center gap-4 py-5 cursor-pointer font-medium leading-relaxed [&::-webkit-details-marker]:hidden">
                {item.knelt}
                <Icon name="chevron-down" className="ml-auto size-5 group-open:rotate-180 group-open:text-amber-600" />
              </summary>
              <div className="pb-6"><Uitwerking item={item} /></div>
            </details>
          ))}
        </div>
      </div>
      <div id={id} className="hidden lg:block" aria-live="polite">
        <Uitwerking key={selected} item={knelpunten[selected]!} />
      </div>
    </div>
  );
}
