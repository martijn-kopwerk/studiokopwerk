import { useState } from 'react';
import { action, choice, line, subtle, title } from './ui';

const times = ['Dinsdag 9–12 uur', 'Woensdag 13–16 uur'];
const stages = ['In de werkplaats', 'Klaar voor bezorging', 'Bezorging gepland'];
export function Portaal() {
  const [ready, setReady] = useState(false);
  const [time, setTime] = useState(-1);
  const [customer, setCustomer] = useState(false);
  const [document, setDocument] = useState(false);
  const stage = time >= 0 ? 2 : ready ? 1 : 0;
  return (
    <>
      <h3 className={title}>“Wanneer komt mijn bank?”</h3>
      <div className="grid grid-cols-2 gap-2">
        {['Jij', 'Je klant'].map((name, i) => (
          <button
            key={name}
            className={choice}
            aria-pressed={customer === !!i}
            onClick={() => setCustomer(!!i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="rounded-xl p-4 bg-slate-100 dark:bg-slate-800">
        <div className={line}>
          <div>
            <p className={subtle}>Bestelling 840</p>
            <p className="font-semibold">Bank Linde</p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 142 76" className="w-28">
            <g stroke="currentColor" strokeWidth="2" className="text-slate-900 fill-amber-400">
              <rect x="14" y="6" width="114" height="43" rx="10" />
              <path d="M71 7V40M17 59V71M125 59V71" strokeWidth="3" />
              <rect x="8" y="39" width="126" height="23" rx="6" />
              <path d="M16 52H126M71 39V52" fill="none" />
              {[3, 120].map((x) => (
                <rect key={x} x={x} y="25" width="19" height="37" rx="6" />
              ))}
              <rect
                transform="rotate(12 102 27)"
                x="89"
                y="16"
                width="24"
                height="24"
                rx="4"
                className="fill-white"
              />
            </g>
          </svg>
        </div>
        <div className="flex my-3 gap-1" aria-hidden="true">
          {stages.map((s, i) => (
            <div
              key={s}
              className={
                'h-1 grow rounded-md motion-safe:transition-colors ' +
                (stage >= i ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-600')
              }
            />
          ))}
        </div>
        <p role="status" className="font-semibold">
          {stages[stage]} {time >= 0 && '· ' + times[time]}
        </p>
      </div>
      {customer ? (
        <>
          <p>
            {!ready
              ? 'We maken je bank nog. Zodra hij klaar is kun je hier zelf een bezorgmoment kiezen.'
              : time < 0
                ? 'Je bank is klaar. Wanneer ben je thuis?'
                : 'We komen langs op het gekozen tijdstip. Liever een ander moment?'}
          </p>
          {ready && (
            <div className="flex gap-2 flex-wrap">
              {times.map((t, i) => (
                <button
                  key={t}
                  className={choice + ' grow'}
                  aria-pressed={time === i}
                  onClick={() => setTime(i)}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          {document && (
            <details>
              <summary className="cursor-pointer py-2 underline">Onderhoudsadvies</summary>Stofzuig de bank op
              een lage stand met een zachte borstel.
            </details>
          )}
          <button className={action} onClick={() => setCustomer(false)}>
            Terug naar de zaak
          </button>
        </>
      ) : (
        <>
          {!ready && (
            <button className={action} onClick={() => setReady(true)}>
              Meld de bank gereed
            </button>
          )}
          <label className="flex gap-2 items-center min-h-11">
            <input
              className="size-5 accent-amber-500"
              type="checkbox"
              checked={document}
              onChange={(e) => setDocument(e.target.checked)}
            />{' '}
            Deel het onderhoudsadvies
          </label>
          <button className={ready ? action : choice} onClick={() => setCustomer(true)}>
            Kijk mee met je klant
          </button>
        </>
      )}
      <div className={line}>
        <span className={subtle}>
          {customer ? 'Op de zaak' : 'Je klant ziet'} · {time >= 0 ? times[time] : stages[stage]}
        </span>
        <button
          className="underline min-h-11"
          onClick={() => {
            setTime(-1);
            setCustomer(false);
            setReady(false);
            setDocument(false);
          }}
        >
          Opnieuw
        </button>
      </div>
    </>
  );
}
