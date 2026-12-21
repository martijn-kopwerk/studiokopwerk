import { useState } from 'react';
import { Planning } from './proef/Planning';
import { Offerte } from './proef/Offerte';
import { Portaal } from './proef/Portaal';

const examples = { Ziekmelding: Planning, Spraakmemo: Offerte, 'Klant belt': Portaal };
type ExampleName = keyof typeof examples;

export function Proefversie() {
  const [example, choose] = useState<ExampleName>('Ziekmelding');
  const Example = examples[example];
  return (
    <section
      id="proberen"
      aria-label="Probeer het zelf"
      className="w-full min-w-0 max-w-xl scroll-mt-24 text-slate-900 dark:text-slate-100"
    >
      <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 shadow-[0_12px_42px_rgba(15,23,42,0.07)] dark:shadow-none">
        <div
          role="group"
          aria-label="Kies een voorbeeld"
          className="grid grid-cols-3 mx-1 sm:mx-7 border-b border-slate-200 dark:border-slate-700"
        >
          {(Object.keys(examples) as ExampleName[]).map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={name === example}
              onClick={() => choose(name)}
              className="min-h-13 sm:min-h-16 border-b-2 border-transparent text-xs sm:text-sm font-medium text-subtle dark:text-slate-400 aria-pressed:border-amber-500 aria-pressed:text-slate-950 dark:aria-pressed:text-white hover:text-slate-950 dark:hover:text-white focus-visible:-outline-offset-4"
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-4 sm:min-h-[23rem] p-4 min-[390px]:p-5 sm:p-7 text-sm leading-relaxed">
          <div key={example} className="flex flex-col gap-4 motion-safe:animate-rise">
            <Example />
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-slate-600 dark:text-slate-300">
        Probeer het zelf · Alle gegevens zijn verzonnen
      </p>
    </section>
  );
}
