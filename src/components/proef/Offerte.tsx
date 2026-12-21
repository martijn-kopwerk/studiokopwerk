import { useEffect, useRef, useState } from 'react';
import { action, choice, line, subtle, title } from './ui';

const parts = [
  { start: 0, text: 'Oké, ik kom net bij de familie Jansen vandaan.' },
  { start: 3.52, text: 'Ze willen dus de hele woonkamer geschilderd hebben,' },
  { start: 6.54, text: 'dat is zo’n vijfentachtig vierkante meter.' },
  { start: 9.55, text: 'De kozijnen moesten ook meegenomen worden, ja.' },
  { start: 12.82, text: 'Plafond doen ze zelf.' },
  { start: 14.72, text: 'En, o ja, het moet voor kerst afgerond worden.' },
];
const finished = parts.length + 1;
const memoArea = 85;
const waveform = [12, 17, 15, 16, 15, 16, 15, 14, 14, 14, 15, 16, 15, 17, 16, 15, 15, 15, 14, 16, 15, 14, 14, 15, 9, 8, 15, 17, 16, 15, 15, 16, 12, 7, 12, 16, 17, 16, 14, 9, 16, 17, 14, 15, 16, 15, 14, 13, 10, 2];
const money = new Intl.NumberFormat('nl-NL', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});
export function Offerte() {
  const [step, setStep] = useState(0);
  const [silent, setSilent] = useState(false);
  const [frames, setFrames] = useState(0);
  const [area, setArea] = useState(memoArea);
  const [mail, setMail] = useState(false);
  const playing = step > 0 && step <= parts.length;
  const audio = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      audio.current?.pause();
      audio.current = null;
    };
  }, []);

  function finish() {
    audio.current?.pause();
    audio.current = null;
    setStep(finished);
    setProgress(1);
  }

  function play() {
    setMail(false);
    setFrames(0);
    setArea(memoArea);
    setSilent(false);
    setProgress(0);
    setStep(1);
    const memo = new Audio('/audio/kopwerk-offertememo.mp3?v=2');
    audio.current = memo;
    memo.ontimeupdate = () => {
      if (audio.current !== memo) return;
      setStep(parts.filter((part) => part.start <= memo.currentTime).length);
      if (memo.duration) setProgress(memo.currentTime / memo.duration);
    };
    memo.onended = () => {
      if (audio.current === memo) finish();
    };
    const failed = () => {
      if (audio.current !== memo) return;
      setSilent(true);
      finish();
    };
    memo.onerror = failed;
    void memo.play().catch(failed);
  }

  const total = area * 24 + frames * 90;
  const cost = area * 16 + frames * 70;
  return (
    <>
      <h3 className={title}>Van spraakbericht naar offerte</h3>
      <div className="rounded-xl bg-slate-950 text-white p-3 space-y-3">
        <button
          className="flex items-center gap-3 w-full min-h-11"
          onClick={playing ? finish : play}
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
            {waveform.map((h, i) => {
              return (
                <path
                  key={i}
                  d={'M' + (2 + i * 4) + ' ' + (20 - h) + 'v' + 2 * h}
                  strokeWidth="2"
                  stroke="currentColor"
                  className={i < progress * waveform.length ? 'text-amber-400' : 'text-slate-400'}
                />
              );
            })}
          </svg>
        </button>
        <p>
          {parts.map((p, i) => (
            <span key={p.start} className={i === step - 1 ? 'text-amber-300' : ''}>
              {p.text}{' '}
            </span>
          ))}
        </p>
        {silent && <p className="text-xs">Afspelen lukt niet. Je kunt het bericht hierboven lezen.</p>}
      </div>
      {!step && (
        <button className={choice} onClick={finish}>
          Bekijk meteen de offerte
        </button>
      )}
      {step > 0 && (
        <div className="space-y-3 tabular-nums">
          <p className="font-semibold">Familie Jansen {step >= 6 && '· Gewenst vóór de kerst'}</p>
          {step >= 3 && <p className={subtle}>Controleer of de {memoArea} m² over de muren gaat.</p>}
          {step >= 3 && (
            <label className="block">
              Muren woonkamer · {area} m² × € 24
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
          {step >= 4 && (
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
          {step >= 5 && <p>Plafond · doet de familie zelf</p>}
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
                  ' m² aan muren in de woonkamer en ' +
                  frames +
                  ' ' +
                  (frames === 1 ? 'kozijn' : 'kozijnen') +
                  ' kom ik uit op ' +
                  money.format(total) +
                  ' exclusief btw. Ik kijk of ik het schilderwerk voor de kerst kan afronden.'
                : 'hoeveel kozijnen mag ik meerekenen? Dan maak ik de offerte voor het schilderwerk af.'}{' '}
              Het plafond laten we zoals afgesproken aan jullie over.
            </p>
          )}
        </>
      )}
    </>
  );
}
