import { describe, expect, it } from 'vitest';
import * as template from '../content/werk/_sjabloon/index.md';
import { orderProjects, parseProject, type ProjectModule } from './projects';

const Text = () => null;
const module = (frontmatter: Record<string, unknown>): ProjectModule => ({ default: Text, frontmatter });
const base = { titel: 'Sneller van vraag naar antwoord', klant: 'Klant', datum: '2026-05-01' };

describe('parseProject', () => {
  it('accepts an opdracht with only text', () => {
    const project = parseProject('alleen-tekst', module(base), {});
    expect(project.title).toBe('Sneller van vraag naar antwoord');
    expect(project.media).toBeUndefined();
    expect(project.draft).toBe(false);
  });

  it('names every missing field at once, in Dutch', () => {
    expect(() => parseProject('leeg', module({}), {})).toThrow(/"titel" ontbreekt; "klant" ontbreekt; "datum" ontbreekt/);
  });

  it('takes a quote or a number beside the text', () => {
    expect(parseProject('c', module({ ...base, citaat: 'Een zin.', naam: 'Naam' }), {}).media).toEqual({
      kind: 'citaat',
      quote: 'Een zin.',
      name: 'Naam',
      role: undefined,
    });
    expect(() => parseProject('g', module({ ...base, getal: '40%' }), {})).toThrow(/"label" ontbreekt/);
  });

  it('requires an image to sit in the opdracht folder, with alt text', () => {
    expect(() => parseProject('b', module({ ...base, beeld: './foto.webp' }), {})).toThrow(
      /foto\.webp staat niet in de map.*"alt" ontbreekt/
    );
    const project = parseProject('b', module({ ...base, beeld: './foto.webp', alt: 'Een scherm' }), {
      './foto.webp': '/assets/foto-abc123.webp',
    });
    expect(project.media).toEqual({ kind: 'beeld', image: '/assets/foto-abc123.webp', alt: 'Een scherm' });
  });

  it('allows at most one of image, quote and number', () => {
    expect(() => parseProject('twee', module({ ...base, citaat: 'x', naam: 'y', getal: '1', label: 'z' }), {})).toThrow(
      /hoogstens één/
    );
  });

  it('takes steps and up to two quotes beside an image', () => {
    const images = { './foto.webp': '/assets/foto.webp' };
    const withImage = { ...base, beeld: './foto.webp', alt: 'Een scherm' };
    const project = parseProject(
      'verloop',
      module({
        ...withImage,
        verloop: [{ wanneer: 'Oktober', wat: 'De vraag' }],
        citaten: [{ citaat: 'Een zin.', naam: 'Naam', rol: 'Rol' }, { citaat: 'Nog een.', naam: 'Ander' }],
      }),
      images
    );
    expect(project.steps).toEqual([{ when: 'Oktober', what: 'De vraag' }]);
    expect(project.quotes).toEqual([
      { quote: 'Een zin.', name: 'Naam', role: 'Rol' },
      { quote: 'Nog een.', name: 'Ander' },
    ]);
    expect(() =>
      parseProject('te-veel', module({ ...withImage, citaten: [{}, {}, {}], verloop: [{ wanneer: 'Mei' }] }), images)
    ).toThrow(/verloop 1: "wanneer" en "wat" zijn allebei nodig; "citaten" moet een lijst van 1 tot 2 punten zijn/);
    expect(() => parseProject('zonder-beeld', module({ ...base, citaten: [{ citaat: 'x', naam: 'y' }] }), {})).toThrow(
      /"citaten" kan alleen naast een "beeld"/
    );
  });

  it('takes a film beside the image, scene by scene', () => {
    const images = { './foto.webp': '/assets/foto.webp', './scene.webp': '/assets/scene.webp' };
    const withImage = { ...base, beeld: './foto.webp', alt: 'Een scherm' };
    const project = parseProject(
      'film',
      module({ ...withImage, film: [{ beeld: './scene.webp', alt: 'Een inbox', tekst: 'Wat om je vraagt staat bovenaan.' }] }),
      images
    );
    expect(project.film).toEqual([
      { image: '/assets/scene.webp', alt: 'Een inbox', text: 'Wat om je vraagt staat bovenaan.', focus: '50% 50%' },
    ]);

    expect(() =>
      parseProject('film', module({ ...withImage, film: [{ beeld: './weg.webp', focus: 'links' }] }), images)
    ).toThrow(/scène 1: \.\/weg\.webp staat niet in de map van deze opdracht; scène 1: "alt" ontbreekt.*"tekst" ontbreekt.*"focus" moet/);
    expect(() => parseProject('film', module({ ...base, film: [] }), images)).toThrow(/lijst met scènes/);
    expect(() =>
      parseProject('film', module({ ...base, getal: '7', label: 'programma\'s', film: [{ beeld: './scene.webp' }] }), images)
    ).toThrow(/alleen naast een "beeld"/);
  });

  it('plays the film as one silent video when there is a filmpje, each scene from its second', () => {
    const images = {
      './foto.webp': '/assets/foto.webp',
      './scene.webp': '/assets/scene.webp',
      './film.webm': '/assets/film.webm',
      './film.mp4': '/assets/film.mp4',
      './staand.webm': '/assets/staand.webm',
      './staand.mp4': '/assets/staand.mp4',
    };
    const withImage = { ...base, beeld: './foto.webp', alt: 'Een scherm' };
    const scene = { beeld: './scene.webp', alt: 'Een inbox', tekst: 'Wat om je vraagt staat bovenaan.' };
    const filmpje = { liggend: './film.webm', staand: './staand.webm' };
    const project = parseProject(
      'film',
      module({ ...withImage, filmpje, film: [{ ...scene, vanaf: 0 }, { ...scene, vanaf: 6.5 }] }),
      images
    );
    expect(project.video).toEqual({
      wide: { webm: '/assets/film.webm', mp4: '/assets/film.mp4' },
      upright: { webm: '/assets/staand.webm', mp4: '/assets/staand.mp4' },
    });
    expect(project.film?.map((s) => s.from)).toEqual([0, 6.5]);

    expect(() => parseProject('film', module({ ...withImage, filmpje, film: [scene] }), images)).toThrow(
      /scène 1: "vanaf" moet de seconde zijn/
    );
    expect(() =>
      parseProject('film', module({ ...withImage, filmpje: { liggend: './weg.webm', staand: './film.mp4' }, film: [{ ...scene, vanaf: 0 }] }), images)
    ).toThrow(/weg\.webm en \.\/weg\.mp4 moeten allebei.*"staand" moet een \.webm-bestand zijn/);
    expect(() => parseProject('film', module({ ...withImage, filmpje }), images)).toThrow(/alleen naast "film"/);
  });

  it('lets one scene stand in for the image on Begin, with its own line', () => {
    const images = { './foto.webp': '/assets/foto.webp', './scene.webp': '/assets/scene.webp' };
    const withImage = { ...base, beeld: './foto.webp', alt: 'Een scherm' };
    const scene = { beeld: './scene.webp', alt: 'Een antwoord', tekst: 'AI schrijft mee.' };
    const project = parseProject('film', module({ ...withImage, film: [scene, { ...scene, begin: 'Dat scheelt tijd.' }] }), images);
    expect(project.begin).toEqual({ image: '/assets/scene.webp', alt: 'Een antwoord', line: 'Dat scheelt tijd.' });

    expect(() =>
      parseProject('film', module({ ...withImage, film: [{ ...scene, begin: 'Een.' }, { ...scene, begin: 'Twee.' }] }), images)
    ).toThrow(/scène 2: "begin" mag maar bij één scène staan/);
    expect(() => parseProject('film', module({ ...withImage, film: [{ ...scene, begin: true }] }), images)).toThrow(
      /"begin" moet één zin zijn/
    );
  });

  it('sets the saving of the Begin scene as a number', () => {
    const images = { './foto.webp': '/assets/foto.webp', './scene.webp': '/assets/scene.webp' };
    const withImage = { ...base, beeld: './foto.webp', alt: 'Een scherm' };
    const scene = { beeld: './scene.webp', alt: 'Een antwoord', tekst: 'AI schrijft mee.' };
    const line = 'Dat scheelt zeker vijf minuten per mail.';
    const project = parseProject('film', module({ ...withImage, film: [{ ...scene, begin: line, getal: '5 min' }] }), images);
    expect(project.begin?.figure).toEqual({ value: '5', unit: 'min' });

    expect(() => parseProject('film', module({ ...withImage, film: [{ ...scene, getal: '5 min' }] }), images)).toThrow(
      /"getal" kan alleen naast "begin"/
    );
    expect(() =>
      parseProject('film', module({ ...withImage, film: [{ ...scene, begin: line, getal: 'veel' }] }), images)
    ).toThrow(/"getal" moet met een getal beginnen/);
  });

  it('rejects folder names that would make an awkward name', () => {
    expect(() => parseProject('Mijn Opdracht', module(base), {})).toThrow(/mapnaam/);
  });

  it('keeps the template valid, so copying it always gives a working start', () => {
    expect(parseProject('sjabloon', template as unknown as ProjectModule, {}).draft).toBe(true);
  });
});

describe('orderProjects', () => {
  it('puts the newest first and numbers them in that order', () => {
    const older = parseProject('ouder', module({ ...base, datum: '2025-01-01' }), {});
    const newer = parseProject('nieuwer', module({ ...base, datum: '2026-01-01' }), {});
    expect(orderProjects([older, newer]).map((p) => `${p.number} ${p.slug}`)).toEqual(['01 nieuwer', '02 ouder']);
  });
});
