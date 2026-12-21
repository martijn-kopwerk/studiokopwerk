import { useState } from 'react';
import { action, choice, line, subtle, title } from './ui';

const jobs = [
  { time: '08.30', place: 'Helpman', task: 'Spoed · lekkage', customer: 'Bakker' },
  { time: '10.30', place: 'Haren', task: 'Onderhoud · klant heeft vrijgenomen', customer: 'Smit' },
  { time: '13.00', place: 'Centrum', task: 'Keuring · Sam is bevoegd', customer: 'Visser' },
  { time: '15.00', place: 'Noord', task: 'Montage', customer: 'De Vries' },
];

export function Planning() {
  const [plan, setPlan] = useState<'open' | 'reserve' | 'today'>('open');
  const [messages, setMessages] = useState(false);
  const open = plan === 'open';
  const today = plan === 'today';
  const assigned = ['Jo', today ? 'Sam' : 'Bellen', 'Sam', 'Jo'];

  return (
    <>
      <h3 className={title}>Monteur ziek. Wie neemt het over?</h3>
      <div className="rounded-xl rounded-bl-none bg-slate-950 text-white p-3">
        <p className="text-xs font-semibold text-amber-400">Dennis · 07.12 uur</p>
        <p>Goedemorgen, ik ben vannacht flink ziek geworden. Ik red het vandaag echt niet.</p>
      </div>
      <div className="space-y-2">
        <div className={line + ' font-semibold'} aria-live="polite">
          {open ? '4 afspraken zonder monteur' : today ? 'Alle 4 gaan door' : '3 gaan door · 1 klant bellen'}
        </div>
        <div className="ml-12 grid grid-cols-3 text-center text-xs font-semibold" aria-hidden="true">
          <span>{open ? 'Dennis' : 'Bellen'}</span><span>Jo</span><span>Sam</span>
        </div>
        <ul className="space-y-2">
          {jobs.map(({ time, place, task }, i) => {
            const owner = open ? 'Open' : assigned[i];
            const column = owner === 'Jo' ? 1 : owner === 'Sam' ? 2 : 0;
            return (
              <li key={place} className="grid grid-cols-[3rem_1fr] items-center">
                <span className="text-xs tabular-nums">{time}</span>
                <div className="rounded-md bg-slate-100 dark:bg-slate-800">
                  <div
                    style={{ transform: 'translateX(' + column * 100 + '%)' }}
                    className={'w-1/3 text-center text-xs py-1.5 font-semibold rounded-md motion-safe:transition-transform motion-safe:duration-500 ' +
                      (open ? 'bg-rose-100 text-rose-900' : column === 0 ? 'bg-amber-100 text-amber-950'
                        : column === 1 ? 'bg-teal-100 text-teal-950' : 'bg-sky-100 text-sky-950')}
                  >
                    {place}<span className="sr-only"> · {owner}</span>
                  </div>
                </div>
                <span className={subtle + ' col-start-2 mt-0.5'}>{task}</span>
              </li>
            );
          })}
        </ul>
      </div>
      {open ? (
        <>
          <p>De lekkage kost Jo de hele ochtend. Je wilt Sam vrijhouden voor spoed. Wat kan er nog wel?</p>
          <button className={action} onClick={() => setPlan('reserve')}>Los de planning op</button>
        </>
      ) : (
        <>
          <div className="border-l-2 border-amber-500 pl-3 space-y-2">
            <p aria-live="polite">{today
              ? 'Sam rijdt om 10.30 uur naar Haren. Tot 12 uur is er dan niemand vrij voor spoed.'
              : 'Sam blijft de ochtend vrij voor spoed. Bel de familie Smit om het onderhoud naar morgen te verplaatsen.'}</p>
            <button autoFocus className={choice + ' w-full'} onClick={() => setPlan(today ? 'reserve' : 'today')}>
              {today ? 'Houd Sam toch vrij voor spoed' : 'Help de klant in Haren toch vandaag'}
            </button>
          </div>
          <button className={action} aria-expanded={messages} onClick={() => setMessages(!messages)}>
            {messages ? 'Sluit de berichten' : 'Bekijk 4 conceptberichten'}
          </button>
          {messages && (
            <ul className="space-y-3" aria-live="polite">
              {jobs.map(({ customer, time, place }, i) => (
                <li key={place}>
                  <strong>{assigned[i] === 'Bellen' ? 'Belvoorstel' : place}</strong>
                  <p>Beste familie {customer}, {assigned[i] === 'Bellen'
                    ? 'onze monteur is uitgevallen. Ik weet dat u vrij hebt genomen. Zou morgen om 10.30 uur ook lukken?'
                    : assigned[i] + ' neemt de afspraak van Dennis over en komt vandaag om ' + time + ' uur bij u langs.'}</p>
                </li>
              ))}
            </ul>
          )}
          <button className={choice} onClick={() => { setMessages(false); setPlan('open'); }}>Opnieuw</button>
        </>
      )}
    </>
  );
}
