import { useState } from 'react';
import { Icon } from './ui/Icon';
import type { SchetsNaam } from './KnelpuntSchets';

const keuze = 'inline-flex items-center gap-2 min-h-11 px-3 rounded-lg bg-slate-900 hover:bg-slate-700 text-white dark:bg-white dark:hover:bg-amber-200 dark:text-slate-950 text-sm font-medium';
const titel = 'font-display font-medium text-xl sm:text-2xl leading-tight tracking-heading';

function Planning() {
  const [monteur, kies] = useState('');
  return (
    <>
      <p className={titel}>Ketelonderhoud · Haren</p>
      <p>Morgen, 09.00 tot 10.00 uur</p>
      <div className="flex items-center justify-between flex-wrap py-3 gap-2 border-y border-slate-200 dark:border-white/15">
        <span>Werkbon 314</span>
        <span className="flex items-center gap-2 font-semibold">{monteur && <Icon name="check" />}{monteur || 'Nog niemand ingepland'}</span>
      </div>
      <p>{monteur ? 'De werkbon staat nu in de planning van ' + monteur + '.' : 'Twee monteurs hebben nog plek. Wie gaat erheen?'}</p>
      <div className="flex flex-wrap gap-2">
        {monteur ? <button className={keuze} onClick={() => kies('')}>Andere monteur</button> :
          ['Sam', 'Noor'].map((naam, i) => <button key={naam} className={keuze} onClick={() => kies(naam)}>{naam} · {i ? 12 : 4} km</button>)}
      </div>
    </>
  );
}

function Aanvraag() {
  const [draft, show] = useState(false);
  return (
    <>
      <p className={titel}>Offerte voor een tuinhek</p>
      <p>“Dag, ik ben verhuisd naar de Kerkstraat. Kunnen jullie daar 12 meter hek plaatsen? Groet, Julia”</p>
      <div className="rounded-xl bg-slate-100 dark:bg-white/10 p-3">
        <p>Julia · Kerkstraat · 12 m × € 80 = € 960</p>
        <p className="font-semibold">{draft ? 'Conceptmail aan Julia' : 'Het huisnummer ontbreekt nog.'}</p>
        {draft && <p>Hoi Julia, op welk nummer in de Kerkstraat mogen we het hek plaatsen?</p>}
      </div>
      <button className={keuze} onClick={() => show(!draft)}>{draft ? 'Terug naar de aanvraag' : 'Vraag het huisnummer'}</button>
    </>
  );
}

function Factuur() {
  const [mei, kies] = useState(false);
  const maand = mei ? 'mei' : 'juni';
  return (
    <>
      <p className={titel}>Mijn facturen</p>
      <div className="flex gap-2">
        {['Juni', 'Mei'].map((naam, i) => (
          <button key={naam} aria-pressed={mei === Boolean(i)} onClick={() => kies(Boolean(i))}
            className="min-h-11 px-4 rounded-lg border border-slate-300 dark:border-slate-600 aria-pressed:bg-amber-300 aria-pressed:text-slate-950">{naam}</button>
        ))}
      </div>
      <p className="text-base">Onderhoudscontract · € 45,00</p>
      <p>Betaald op {mei ? '28 mei' : '25 juni'}</p>
      <a className={keuze} download={'voorbeeldfactuur-' + maand + '.txt'}
        href={'data:text/plain;charset=utf-8,' + encodeURIComponent('VOORBEELD • Geen echte factuur\nOnderhoudscontract ' + maand + '\nBedrag € 45,00\nBetaald op ' + (mei ? '28 mei' : '25 juni'))}>
        Download voorbeeld <Icon name="arrow-right" />
      </a>
    </>
  );
}

function Badkamer() {
  const [douche, kies] = useState(true);
  return (
    <>
      <p className={titel}>Wat wil je laten verbouwen?</p>
      <div className="flex flex-wrap gap-2">
        {['Alleen de douche', 'Hele badkamer'].map((label, i) => (
          <button key={label} aria-pressed={douche === (i === 0)} onClick={() => kies(i === 0)}
            className="min-h-11 px-3 rounded-lg border border-slate-300 dark:border-slate-600 aria-pressed:bg-amber-300 aria-pressed:text-slate-950">{label}</button>
        ))}
      </div>
      <p>{douche ? 'We vervangen ook losse douchecabines. De rest van je badkamer kan blijven zoals hij is.' : 'Van leidingwerk tot de laatste tegel. We komen eerst bij je langs om de ruimte op te meten.'}</p>
      <p className="font-semibold">{douche ? 'Stuur bij je aanvraag een foto mee van de cabine met de breedte en diepte.' : 'Geef bij je aanvraag aan wanneer we langs kunnen komen.'}</p>
    </>
  );
}

function Levering() {
  const [bron, toon] = useState(false);
  return (
    <>
      <p className={titel}>Order 840 · Groene bank</p>
      <div className="border-l-2 border-amber-500 pl-3">
        <p className="line-through text-subtle dark:text-slate-400">Verwacht op 5 juni</p>
        <p className="font-semibold">Bevestigd voor 12 juni</p>
      </div>
      <button className={keuze} onClick={() => toon(!bron)} aria-expanded={bron}>{bron ? 'Sluit bericht' : 'Lees de mail van de leverancier'}</button>
      {bron && <p>28 mei · “De stof is binnen. We leveren de bank voor order 840 op 12 juni tussen 9 en 12 uur bij jullie af.”</p>}
    </>
  );
}

function Schrijven() {
  const [direct, setDirect] = useState(false);
  return (
    <>
      <p className={titel}>Kun je de offerte al sturen?</p>
      <p>Je mist nog het aantal gasten. Wat zou jij terugmailen?</p>
      <blockquote className="border-l-2 border-amber-500 pl-3">
        {direct
          ? 'Hoi Eva, voor hoeveel mensen is de lunch? Dan kan ik de offerte afmaken.'
          : 'Geachte mevrouw De Vries, om uw offerteaanvraag in behandeling te kunnen nemen, vernemen wij graag het definitieve aantal deelnemers.'}
      </blockquote>
      <button className={keuze} aria-pressed={direct} onClick={() => setDirect(!direct)}>
        {direct ? 'Vergelijk met het eerste antwoord' : 'Schrijf het zoals ik het zeg'}
      </button>
      {direct && <p>De instructie voor de volgende keer? Spreek de klant aan bij de voornaam. Stel één vraag en leg kort uit waarom je het wilt weten.</p>}
    </>
  );
}

const voorbeelden = { schrijven: Schrijven, werkoverzicht: Planning, offerte: Aanvraag, portaal: Factuur, website: Badkamer, plek: Levering };

export function SchetsVoorbeeld({ naam }: { naam: SchetsNaam }) {
  const Example = voorbeelden[naam];
  return (
    <div aria-live="polite" className="flex flex-col items-start gap-3 text-sm leading-relaxed motion-safe:animate-rise [--rise-from:6px] [animation-duration:0.35s]">
      <span className="text-xs text-subtle dark:text-slate-400">Voorbeeld met verzonnen gegevens</span>
      <Example />
    </div>
  );
}
