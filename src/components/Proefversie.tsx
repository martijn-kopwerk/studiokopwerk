import { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';

const scores = [
  { label: 'Werkplek', value: '8,2', delta: '+0,4', line: '0,22 14,17 28,19 42,11 56,14 70,7 84,9 98,3',
    title: 'Sneller aan de slag', detail: 'Sinds de laatste update starten de laptops gemiddeld twee minuten sneller op.',
    question: 'Merken de mensen die thuiswerken dat ook?' },
  { label: 'Support', value: '7,6', delta: '+0,2', line: '0,20 14,17 28,9 42,14 56,8 70,12 84,6 98,8',
    title: 'Een goede eerste dag', detail: 'Vooral nieuwe medewerkers zijn blij met de hulp bij het instellen van hun laptop.',
    question: 'Welke uitleg hielp hen het meest?' },
  { label: 'Samenwerken', value: '5,4', delta: '−1,3', line: '0,6 14,8 28,4 42,10 56,9 70,16 84,13 98,23',
    title: 'Het geluid valt weg', detail: 'Bij 12 van de 16 meldingen over slecht geluid tijdens het videobellen gaat het om dezelfde vergaderruimte.',
    question: 'Wie kan vandaag de microfoon in kamer 2 testen?' },
];

const action = 'min-h-11 text-sm font-medium underline underline-offset-4 decoration-amber-500 hover:decoration-2';
const heading = 'font-display text-2xl sm:text-3xl font-medium tracking-heading leading-tight text-balance';

function Dashboard() {
  const [selected, select] = useState<number | null>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const back = useRef<HTMLButtonElement>(null);
  const restore = useRef<number | null>(null);
  useEffect(() => {
    if (selected !== null) back.current?.focus({ preventScroll: true });
    else if (restore.current !== null) {
      rows.current[restore.current]?.focus({ preventScroll: true });
      restore.current = null;
    }
  }, [selected]);
  if (selected !== null) {
    const score = scores[selected];
    return (
      <>
        <p>{score.label} · {score.value} op 10</p>
        <h3 className={heading}>{score.title}</h3>
        <p>{score.detail}</p>
        <p className="font-medium">{score.question}</p>
        <button ref={back} className={action} onClick={() => {
          restore.current = selected;
          select(null);
        }}>Terug naar de scores</button>
      </>
    );
  }
  return (
    <>
      <h3 className={heading}>Hoe gaat het met je team?</h3>
      <p>Juni vergeleken met mei. Welke score valt je op?</p>
      <div className="divide-y divide-slate-200 dark:divide-white/15">
        {scores.map((score, i) => {
          const down = score.delta.startsWith('−');
          return (
            <button key={score.label} ref={el => { rows.current[i] = el; }}
              className="flex items-center gap-2 sm:gap-4 w-full min-h-15 py-3 text-left hover:text-amber-800 dark:hover:text-amber-300"
              onClick={() => {
                select(i);
              }}>
              <span className="flex-1 font-medium">{score.label}</span>
              <svg aria-hidden="true" viewBox="-2 0 102 28" className={cn('hidden min-[420px]:block w-1/5', down ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400')}>
                <polyline fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" points={score.line} />
              </svg>
              <strong className="text-lg font-semibold tabular-nums">{score.value}</strong>
              <span className={cn('text-xs font-medium tabular-nums rounded-md px-1.5 py-1', down ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900')}>{score.delta}</span>
              <span aria-hidden="true">›</span>
            </button>
          );
        })}
      </div>
      <p className="text-xs">Kies een score en kijk wat er speelt.</p>
    </>
  );
}

function Offerte() {
  const [step, setStep] = useState(0);
  return (
    <>
      <h3 className={heading}>{['Een mail van Eva', 'Er mist nog iets', 'Een eerste opzet'][step]}</h3>
      {step === 0 && <blockquote className="border-l-2 border-amber-500 pl-4">Kun je bij ons in Haren een middag over AI geven voor 14 collega’s? Graag met voorbeelden uit ons eigen werk.</blockquote>}
      {step === 1 && <><p>Workshop AI · Haren · 14 personen · één middag</p><p>Wanneer wil Eva de workshop houden? Je vraagt het haar even. 12 maart komt goed uit.</p></>}
      {step === 2 && <><p>Hoi Eva, op 12 maart kom ik bij jullie in Haren. In één middag oefenen jullie met z’n veertienen hoe je AI kunt gebruiken voor vragen uit je eigen werk.</p><p>De prijs en voorwaarden bepaal je zelf. Er is niets verstuurd.</p></>}
      <button className={action} onClick={() => setStep((step + 1) % 3)}>
        {['Haal de afspraken eruit', 'Vul 12 maart in en bekijk de tekst', 'Opnieuw beginnen'][step]}
      </button>
    </>
  );
}

function Opstelling() {
  const [swap, setSwap] = useState(false);
  return (
    <>
      <h3 className={heading}>{swap ? 'Sam staat in de spits' : 'Noa meldt zich af'}</h3>
      <svg viewBox="0 0 340 166" aria-hidden="true" className="w-full max-w-sm mx-auto bg-slate-900 rounded-xl">
        <path d="M12 12H328V154H12ZM170 12V154M12 47H52V119H12M328 47H288V119H328" fill="none" stroke="#64748b"/>
        <circle cx="170" cy="83" r="32" fill="none" stroke="#64748b"/>
        {['Bo', 'Yara', 'Mo', 'Luca', swap ? 'Sam' : 'Noa'].map((name, i) => (
          <g key={name} transform={'translate(' + [36,102,102,186,266][i] + ' ' + [78,39,112,78,78][i] + ')'}>
            <circle r="12" className={i === 4 ? 'fill-amber-500' : 'fill-white'}/>
            <text y="29" textAnchor="middle" fill="white" fontSize="12">{name}</text>
          </g>
        ))}
      </svg>
      <button className={action} onClick={() => setSwap(!swap)}>{swap ? 'Wissel terugdraaien' : 'Zet Sam in de spits'}</button>
    </>
  );
}

const examples = { Dashboard, Offerte, Opstelling };

export function Proefversie() {
  const [example, choose] = useState<keyof typeof examples>('Dashboard');
  const Example = examples[example];
  return (
    <section id="proberen" aria-label="Probeer het zelf" className="w-full min-w-0 max-w-xl scroll-mt-24 text-slate-900 dark:text-slate-100">
      <div role="group" aria-label="Kies een voorbeeld" className="flex justify-center mb-4">
        {Object.keys(examples).map(name => (
          <button key={name} aria-pressed={name === example} onClick={() => choose(name as keyof typeof examples)}
            className="min-h-11 rounded-full px-2 min-[390px]:px-3 sm:px-5 text-xs sm:text-sm font-medium aria-pressed:bg-slate-900 aria-pressed:text-white dark:aria-pressed:bg-white dark:aria-pressed:text-slate-900 hover:underline underline-offset-4">
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="flex flex-col items-stretch justify-center gap-4 min-h-80 p-4 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 shadow-xl shadow-slate-900/5 text-sm leading-relaxed">
        <Example />
      </div>
      <p className="mt-4 text-center text-xs text-slate-600 dark:text-slate-300">Proefversie met verzonnen gegevens</p>
    </section>
  );
}
