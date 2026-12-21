import { useEffect, useRef, useState } from 'react';
import { Icon } from './ui/Icon';
import { cn } from '../lib/utils';

const scores = [
  { label: 'Werkplek', value: '82', delta: '+4', line: '0,22 14,17 28,19 42,11 56,14 70,7 84,9 98,3',
    title: 'Sneller aan de slag', detail: 'Sinds de laatste update starten de laptops gemiddeld twee minuten sneller op.',
    question: 'Merken de mensen die thuiswerken dat ook?' },
  { label: 'Support', value: '76', delta: '+2', line: '0,20 14,17 28,9 42,14 56,8 70,12 84,6 98,8',
    title: 'Een goede eerste dag', detail: 'Vooral nieuwe medewerkers zijn blij met de hulp bij het instellen van hun laptop.',
    question: 'Welke uitleg hielp hen het meest?' },
  { label: 'Samenwerken', value: '54', delta: '−13', line: '0,6 14,8 28,4 42,10 56,9 70,16 84,13 98,23',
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
        <p>{score.label} · {score.value} van de 100</p>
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
      <h3 className={heading}>Waarom daalt de score?</h3>
      <p>Je collega’s geven samenwerken 54 van de 100 punten. Vorige maand was dat nog 67.</p>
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
      <p className="text-xs">Kies een score om te zien wat er speelt.</p>
    </>
  );
}

const euro = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
const lunchPrice = 12.5;
const deliveryPrice = 15;
const originalCount = 18;

function Offerte() {
  const [count, setCount] = useState(originalCount);
  const [step, setStep] = useState<'mail' | 'offerte' | 'antwoord'>('mail');
  const extraCourier = count >= 20;
  const delivery = extraCourier ? 2 * deliveryPrice : deliveryPrice;
  const total = euro.format(count * lunchPrice + delivery);
  const next = { mail: 'offerte', offerte: 'antwoord', antwoord: 'mail' } as const;
  const labels = { mail: 'Maak een offerte', offerte: 'Bekijk je antwoord', antwoord: 'Opnieuw proberen' };
  const quantityButton = 'size-11 rounded-lg text-xl hover:bg-amber-100 hover:text-slate-950 disabled:opacity-30';

  return (
    <>
      <div key={step} className="flex flex-col gap-4 motion-safe:animate-rise [--rise-from:6px] [animation-duration:0.35s]">
        {step === 'mail' && (
          <>
            <h3 className={heading}>Van mail naar offerte</h3>
            <div className="rounded-2xl bg-slate-50 dark:bg-white/5 p-4 sm:p-5">
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="grid place-items-center rounded-full size-10 bg-amber-100 text-amber-950 font-semibold">EV</span>
                <div>
                  <p className="font-semibold">Eva de Vries</p>
                  <p className="text-xs text-subtle dark:text-slate-300">Lunch op vrijdag</p>
                </div>
                <span className="ml-auto text-xs text-subtle dark:text-slate-400">09.14</span>
              </div>
              <p className="text-[0.9375rem] sm:text-base leading-relaxed">Hoi, kunnen jullie vrijdag om <Mark>12 uur</Mark> een lunch bezorgen voor <Mark>18 mensen</Mark> in <Mark>Haren</Mark>? Wat kost dat inclusief bezorgen?</p>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">€ 12,50 per lunch · Bezorging € 15, vanaf 20 lunches € 30</p>
          </>
        )}
        {step === 'offerte' && (
          <>
            <h3 className={heading}>Lunch in Haren</h3>
            <p>Vrijdag om 12.00 uur · Eva de Vries</p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>Aantal personen</span>
              <div className="flex items-center rounded-xl border border-slate-300 dark:border-slate-600">
                <button aria-label="Eén persoon minder" className={quantityButton} disabled={count <= 1} onClick={() => setCount(count - 1)}>−</button>
                <span className="w-9 text-center font-semibold tabular-nums">{count}</span>
                <button aria-label="Eén persoon meer" className={quantityButton} disabled={count >= 99} onClick={() => setCount(count + 1)}>+</button>
              </div>
            </div>
            <p className="text-xs text-subtle dark:text-slate-300">{extraCourier ? 'Vanaf 20 lunches gaat er een tweede bezorger mee.' : 'Probeer eens 21 personen. Wat gebeurt er met de bezorgkosten?'}</p>
            <div className="grid grid-cols-[1fr_auto] gap-2 tabular-nums">
              <span>{count} × € 12,50</span><span className="text-right">{euro.format(count * lunchPrice)}</span>
              <span>{extraCourier ? 'Bezorgen · 2 bezorgers' : 'Bezorgen'}</span><span className="text-right">{euro.format(delivery)}</span>
            </div>
            <div className="flex justify-between gap-2 border-t border-slate-200 dark:border-white/20 pt-3 font-semibold text-lg"><span>Totaal</span><span>{total}</span></div>
            {/* Announce only what changed, not the whole panel, when the number of people changes */}
            <p className="sr-only" aria-live="polite">{count} personen, totaal {total}</p>
          </>
        )}
        {step === 'antwoord' && (
          <>
            <h3 className={heading}>Klaar om na te lezen</h3>
            <div className="rounded-2xl bg-slate-50 dark:bg-white/5 p-4 sm:p-5 space-y-3">
              <p>Hoi Eva,</p>
              <p>Vrijdag om 12.00 uur kunnen we de lunch bezorgen in Haren. Voor {count === 1 ? '1 persoon' : count + ' personen'} kom je inclusief bezorging uit op <Mark>{total}</Mark>.</p>
              <p>Waar in Haren mogen we zijn?</p>
            </div>
            <p className="text-xs">Dit is een concept. Er wordt niets verstuurd.</p>
          </>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-auto">
        <button className="inline-flex items-center gap-3 px-4 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold rounded-xl"
          onClick={() => {
            if (step === 'antwoord') setCount(originalCount);
            setStep(next[step]);
          }}>
          {labels[step]}<Icon name={step === 'antwoord' ? 'restart' : 'arrow-right'} />
        </button>
        {step !== 'mail' && (
          <button className={action} onClick={() => {
            if (step === 'offerte') setCount(originalCount);
            setStep(step === 'offerte' ? 'mail' : 'offerte');
          }}>
            {step === 'offerte' ? 'Terug naar de mail' : 'Aantal aanpassen'}
          </button>
        )}
      </div>
    </>
  );
}

function Mark({ children }: { children: string }) {
  return <mark className="text-inherit bg-transparent shadow-[inset_0_-0.42em_0_#fbbf2459]">{children}</mark>;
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

const examples = { Offerte, Dashboard, Opstelling };
type ExampleName = keyof typeof examples;

export function Proefversie() {
  const [example, choose] = useState<ExampleName>('Offerte');
  const Example = examples[example];
  return (
    <section id="proberen" aria-label="Probeer het zelf" className="w-full min-w-0 max-w-xl scroll-mt-24 text-slate-900 dark:text-slate-100">
      <div className="overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 shadow-[0_12px_42px_rgba(15,23,42,0.07)] dark:shadow-none">
        <div role="group" aria-label="Kies een voorbeeld" className="grid grid-cols-[1fr_1.2fr_1.1fr] mx-3 sm:mx-7 border-b border-slate-200 dark:border-slate-700">
          {(Object.keys(examples) as ExampleName[]).map(name => (
            <button type="button" key={name} aria-pressed={name === example} onClick={() => choose(name)}
              className="min-h-13 sm:min-h-16 border-b-2 border-transparent text-xs min-[370px]:text-sm font-medium text-subtle dark:text-slate-400 aria-pressed:border-amber-500 aria-pressed:text-slate-950 dark:aria-pressed:text-white hover:text-slate-950 dark:hover:text-white focus-visible:-outline-offset-4">
              {name}
            </button>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-5 sm:min-h-[23rem] p-4 min-[390px]:p-5 sm:p-7 text-sm leading-relaxed">
          <Example />
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-slate-600 dark:text-slate-300">Probeer het zelf · Alle gegevens zijn verzonnen</p>
    </section>
  );
}
