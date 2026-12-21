import { useState } from 'react';
import { action, choice, line, subtle, title } from './ui';

const projects = [
  { name: 'Bakker · keuken', quote: '6 stopcontacten', extra: '4 extra geplaatst', amount: 440 },
  { name: 'Smit · badkamer', quote: 'Leidingen behouden', extra: 'Afvoer verlegd', amount: 720 },
  { name: 'De Vries · aanbouw', quote: 'Alleen de begane grond', extra: 'Ook boven gestuct', amount: 980 },
];
const euro = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const extra = projects.reduce((sum, p) => sum + p.amount, 0);
const causes = [
  { label: 'Meerwerk zonder factuur', amount: extra },
  { label: 'Hogere materiaalkosten', amount: 1280 },
  { label: 'Meer uren dan begroot', amount: 860 },
];
const loss = causes.reduce((sum, item) => sum + item.amount, 0);
const previous = 12400;

export function Winst() {
  const [step, setStep] = useState(0);
  return (
    <>
      <h3 className={title}>Waar blijft mijn winst?</h3>
      <div className="bg-slate-950 text-white rounded-xl p-4 tabular-nums space-y-3">
        <p className="text-xs text-slate-300">Omzet deze maand · excl. btw</p>
        <div className={line}>
          <strong className="text-3xl">{euro.format(84320)}</strong>
          <span className="text-emerald-300">↑ 18% t.o.v. vorige maand</span>
        </div>
        <div className="border-t border-slate-700 pt-3 space-y-2">
          {['Winst vorige maand', 'Winst deze maand'].map((label, i) => (
            <div key={label}>
              <div className={line + ' text-xs mb-1'}>
                <span>{label}</span><strong>{euro.format(previous - i * loss)}</strong>
              </div>
              <div className="rounded-full h-2 bg-slate-800">
                <div className={'rounded-full h-full ' + (i ? 'bg-amber-400' : 'bg-slate-400')}
                  style={{ width: (100 * (previous - i * loss)) / previous + '%' }} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-amber-300 font-semibold">{euro.format(loss)} minder winst dan vorige maand</p>
      </div>
      {!step ? (
        <button className={action} onClick={() => setStep(1)}>Hoe kan dat?</button>
      ) : (
        <>
          <div className="space-y-3 motion-safe:animate-rise" aria-live="polite">
            <p className={subtle}>Vergelijking van offertes, werkbonnen en facturen</p>
            {causes.map(({ label, amount }, i) => (
              <div key={label}>
                <div className={line}>
                  <span>{label}</span><strong>− {euro.format(amount)}</strong>
                </div>
                <div className="mt-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <div className={'h-full rounded-full ' + (i ? 'bg-slate-400' : 'bg-amber-500')}
                    style={{ width: 100 * amount / loss + '%' }} />
                </div>
              </div>
            ))}
          </div>
          {step === 1 ? (
            <button className={action} onClick={() => setStep(2)}>Bekijk meerwerk bij 3 klanten</button>
          ) : (
            <>
              <div className="space-y-3 motion-safe:animate-rise" aria-live="polite">
                <p className="font-semibold">{step === 3 ? 'Conceptfacturen · excl. btw' : 'Wel op de werkbon, niet op de factuur'}</p>
                {projects.map(({ name, quote, extra: work, amount }) => (
                  <div key={name} className="border-l-2 border-amber-500 pl-3">
                    <div className={line}><strong>{name}</strong><span>{euro.format(amount)}</span></div>
                    <p className={subtle}>Offerte · {quote}</p>
                    <p>{step === 3 ? 'Factuurregel' : 'Werkbon'} · {work}</p>
                  </div>
                ))}
              </div>
              {step === 2 ? (
                <button className={action} onClick={() => setStep(3)}>Maak 3 conceptfacturen</button>
              ) : (
                <div role="status" className="rounded-xl bg-teal-50 text-teal-950 p-3">
                  <strong>3 concepten klaar · {euro.format(extra)} excl. btw</strong>
                  <p>Controleer eerst of de klanten akkoord zijn met het meerwerk. Er is niets verstuurd.</p>
                </div>
              )}
            </>
          )}
          <button className={choice} onClick={() => setStep(0)}>Opnieuw</button>
        </>
      )}
    </>
  );
}
