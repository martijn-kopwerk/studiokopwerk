import { useEffect, useRef, useState } from 'react';
import { action, choice, line, subtle, title } from './ui';

const parts = [
  'Net bij Jansen geweest.',
  'Vijfentachtig vierkante meter muren schilderen.',
  'Ook de kozijnen. Het plafond doen ze zelf.',
  'Liefst voor de kerst.',
];
const money = new Intl.NumberFormat('nl-NL', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});
export function Offerte() {
  const [step, setStep] = useState(0);
  const [silent, setSilent] = useState(false);
  const [frames, setFrames] = useState(0);
  const [area, setArea] = useState(85);
  const [mail, setMail] = useState(false);
  const playing = step > 0 && step <= parts.length;
  const session = useRef(0);
  const timer = useRef(0);
  function stop() {
    session.current++;
    window.clearTimeout(timer.current);
    if (window.speechSynthesis?.speaking) window.speechSynthesis.cancel();
  }
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return stop;
  }, []);
  function play() {
    stop();
    setMail(false);
    setFrames(0);
    setArea(85);
    const id = session.current;
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find((v) => v.localService && /^nl/i.test(v.lang));
    setSilent(!voice);
    function read(i: number) {
      if (id !== session.current) return;
      setStep(i + 1);
      if (i === parts.length) return;
      let done = false;
      const next = () => {
        if (done || id !== session.current) return;
        done = true;
        window.clearTimeout(timer.current);
        read(i + 1);
      };
      timer.current = window.setTimeout(next, voice ? 6000 : 1900);
      if (voice) {
        const msg = new SpeechSynthesisUtterance(parts[i]);
        msg.voice = voice;
        msg.lang = voice.lang;
        msg.onend = next;
        msg.onerror = () => {
          if (id === session.current) {
            setSilent(true);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(next, 1900);
          }
        };
        synth.speak(msg);
      }
    }
    read(0);
  }
  const total = area * 24 + frames * 90;
  const cost = area * 16 + frames * 70;
  return (
    <>
      <h3 className={title}>Van spraakbericht naar offerte</h3>
      <div className="rounded-xl bg-slate-950 text-white p-3 space-y-3">
        <button
          className="flex items-center gap-3 w-full min-h-11"
          onClick={() => {
            if (playing) {
              stop();
              setStep(5);
            } else play();
          }}
        >
          <span className="bg-amber-400 text-slate-950 rounded-lg p-3 font-semibold">
            {playing ? 'Sla over' : step ? 'Opnieuw' : 'Speel af'}
          </span>
          <svg
            aria-hidden="true"
            className="flex-1 min-w-0 h-10"
            viewBox="0 0 200 40"
            preserveAspectRatio="none"
          >
            {Array.from({ length: 50 }, (_, i) => {
              const h = 3 + Math.round(15 * Math.abs(Math.sin(i * 17) * Math.cos(i / 6)));
              return (
                <path
                  key={i}
                  d={'M' + (2 + i * 4) + ' ' + (20 - h) + 'v' + 2 * h}
                  strokeWidth="2"
                  stroke="currentColor"
                  className={i < step * 12.5 ? 'text-amber-400' : 'text-slate-400'}
                />
              );
            })}
          </svg>
        </button>
        <p>
          {parts.map((p, i) => (
            <span key={p} className={i === step - 1 ? 'text-amber-300' : ''}>
              {p}{' '}
            </span>
          ))}
        </p>
        {silent && <p className="text-xs">Geen Nederlandse stem beschikbaar. Lees mee.</p>}
      </div>
      {!step && (
        <button className={choice} onClick={() => setStep(5)}>
          Bekijk meteen de offerte
        </button>
      )}
      {step > 0 && (
        <div className="space-y-3 tabular-nums">
          <p className="font-semibold">Familie Jansen {step >= 4 && '· Voor de kerst'}</p>
          {step >= 2 && (
            <label className="block">
              Muren · {area} m² × € 24
              <input
                disabled={playing}
                className="block w-full accent-amber-500 h-8"
                type="range"
                min="10"
                max="200"
                value={area}
                onChange={(e) => setArea(+e.target.value)}
              />
            </label>
          )}
          {step >= 3 && (
            <label className={line}>
              Kozijnen · € 90 per stuk
              <select
                className={choice + ' bg-white dark:bg-slate-900'}
                disabled={playing}
                value={frames}
                onChange={(e) => setFrames(+e.target.value)}
              >
                {Array.from({ length: 13 }, (_, i) => (
                  <option key={i} value={i}>
                    {i || 'Nog onbekend'}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      {!playing && step > 0 && (
        <>
          <div role="status">
            {!frames && <p>Hoeveel kozijnen? Dat ontbreekt nog in je bericht.</p>}
            <div className={line + ' font-semibold'}>
              <span>{frames ? 'Totaal' : 'Alleen muren'} excl. btw</span>
              <span>{money.format(total)}</span>
            </div>
            <p className={subtle}>
              Kosten {money.format(cost)} · Marge {money.format(total - cost)} (
              {Math.round((100 * (total - cost)) / total)}%)
            </p>
          </div>
          <button className={action} aria-expanded={mail} onClick={() => setMail(!mail)}>
            {mail ? 'Sluit de mail' : frames ? 'Maak een conceptmail' : 'Vraag het aantal na'}
          </button>
          {mail && (
            <p>
              Beste familie Jansen,{' '}
              {frames
                ? 'voor ' +
                  area +
                  ' m² muren en ' +
                  frames +
                  ' ' +
                  (frames === 1 ? 'kozijn' : 'kozijnen') +
                  ' kom ik uit op ' +
                  money.format(total) +
                  ' exclusief btw. Ik kijk of het voor de kerst lukt.'
                : 'hoeveel kozijnen mag ik meerekenen? Dan maak ik de offerte voor het schilderwerk af.'}{' '}
              Het plafond laten we zoals afgesproken aan jullie over.
            </p>
          )}
        </>
      )}
    </>
  );
}
