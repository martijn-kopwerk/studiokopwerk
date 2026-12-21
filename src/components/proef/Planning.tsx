import { m, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { action, choice, line, subtle, title } from './ui';

const jobs = [
  ['08.30', 'Haren', 'Storing'],
  ['10.30', 'Helpman', 'Onderhoud'],
  ['13.00', 'Centrum', 'Keuring'],
  ['15.00', 'Noord', 'Montage'],
];
const plans = [
  {
    label: 'Verdelen',
    names: ['Jo', 'Sam', 'Jo', 'Sam'],
    note: 'Beide monteurs nemen twee afspraken over. Ze kruisen elkaar onderweg.',
  },
  {
    label: 'Uitstellen',
    names: ['Jo', 'Morgen?', 'Jo', 'Sam'],
    note: 'Je vraagt of het onderhoud een dag later kan. Sam houdt de ochtend vrij voor spoed.',
  },
  {
    label: 'Korte routes',
    names: ['Jo', 'Jo', 'Sam', 'Sam'],
    note: 'Jo blijft in het zuiden. Sam kan ook keuren en neemt beide adressen in de stad over.',
  },
];

// Schematic stops, ordered from south to north. Paths and messages share one assignment.
const stops = [
  [277, 112],
  [211, 84],
  [161, 43],
  [85, 23],
];
function Route({ names }: { names: string[] }) {
  const reduced = useReducedMotion();
  return (
    <svg aria-hidden="true" viewBox="0 0 360 134" className="w-full bg-slate-900 rounded-xl">
      <defs>
        <pattern
          id="straten"
          width="50"
          height="36"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-18)"
        >
          <path
            d="M0 0H50V36H0Z M16 0V36M0 14H50"
            stroke="currentColor"
            className="text-slate-700"
            fill="none"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="360" height="134" fill="url(#straten)" />
      <path
        d="M-5 105Q70 108 106 75T206 58T365 10"
        fill="none"
        stroke="currentColor"
        className="text-slate-600"
        strokeWidth="9"
      />
      <g fill="none" stroke="currentColor" className="text-slate-500" strokeWidth="2">
        <path d="M38 0L93 134M95 134L156 50L292 7M181 0L246 134M337 0L302 134" />
        <ellipse cx="166" cy="58" rx="74" ry="48" />
      </g>
      {['Jo', 'Sam', 'Open'].map((name, i) => {
        const points = stops.filter((_, k) => names[k] === name);
        if (!points.length) return null;
        const start = i === 1 ? [22, 52] : [341, 83];
        return (
          <g key={name} className={i === 0 ? 'text-amber-400' : 'text-white'} fill="currentColor">
            <m.path
              initial={reduced || i === 2 ? false : { pathLength: 0 }}
              animate={i === 2 ? {} : { pathLength: 1 }}
              transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
              key={points.join()}
              d={
                'M' +
                start +
                points.map(([x, y]) => ' L' + (x + 10) + ',' + (y - 9) + ' L' + x + ',' + y).join('')
              }
              stroke="currentColor"
              strokeDasharray={i === 2 ? '5 5' : undefined}
              strokeWidth="3"
              strokeLinejoin="round"
              fill="none"
            />
            {i !== 2 && (
              <text x={start[0]} y={start[1] - 7} fontSize="16" textAnchor="middle">
                {name}
              </text>
            )}
          </g>
        );
      })}
      {stops.map(([x, y], i) => (
        <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
          <circle
            r="11"
            stroke="currentColor"
            strokeWidth="2"
            className={
              'text-slate-900 motion-safe:transition-colors ' +
              (names[i] === 'Sam'
                ? 'fill-white'
                : names[i] === 'Morgen?'
                  ? 'fill-slate-400'
                  : 'fill-amber-400')
            }
          />
          <text y="5" textAnchor="middle" fontSize="15" fontWeight="600" className="fill-slate-950">
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Planning() {
  const [plan, setPlan] = useState(-1);
  const [show, setShow] = useState(false);
  const names = plans[plan]?.names ?? jobs.map(() => 'Open');
  return (
    <>
      <div>
        <p className={subtle}>07.12 uur · Bericht van Noor</p>
        <h3 className={title}>“Ik ben ziek. Lukt het zonder mij?”</h3>
      </div>
      <Route names={names} />
      <div className="space-y-1 tabular-nums">
        {jobs.map(([time, place, task], i) => (
          <div key={place} className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-subtle dark:text-slate-400">
              {i + 1} · {time}
            </span>
            <span className="grow">
              {place}
              <span className="hidden sm:inline"> · {task}</span>
            </span>
            <span key={names[i]} className="font-semibold motion-safe:animate-rise">
              {names[i]}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Kies een planning">
        {plans.map(({ label }, i) => (
          <button
            key={label}
            className={choice + ' grow'}
            aria-pressed={i === plan}
            onClick={() => {
              setPlan(i === plan ? -1 : i);
              setShow(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status">
        {plans[plan]?.note ?? 'Vier klanten wachten. Hoe verdeel je de afspraken over Jo en Sam?'}
      </p>
      {plan >= 0 && (
        <>
          <div className={line}>
            <button className={action} aria-expanded={show} onClick={() => setShow(!show)}>
              {show ? 'Sluit berichten' : 'Bekijk vier berichten'}
            </button>
            <button
              className="min-h-11 underline"
              onClick={() => {
                setPlan(-1);
                setShow(false);
              }}
            >
              Herstel
            </button>
          </div>
          {show && (
            <ul className="divide-y divide-slate-300 dark:divide-slate-700">
              {jobs.map(([time, place, task], i) => (
                <li className="py-2" key={place}>
                  <strong>
                    {place} · {task}
                  </strong>
                  <br />
                  {names[i] === 'Morgen?'
                    ? 'Kunnen we morgen om ' + time + ' uur bij je terecht?'
                    : names[i] + ' komt vandaag in plaats van Noor. De afspraak blijft om ' + time + ' uur.'}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
