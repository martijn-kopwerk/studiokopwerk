import { describe, expect, it } from 'vitest';
import { render } from './entry-server';
import { renderHead } from './lib/head';
import { projects, type Project } from './lib/projects';
import { buildRoutes, findRoute, normalizePath, routes } from './routes';

describe('prerendering', () => {
  it('renders home with its heading, call to action and own head tags', () => {
    const { html, head } = render('/');
    expect(html).toMatch(/<h1[^>]*id="hero-title"/);
    expect(html).toContain('Vertel waar het knelt');
    expect(head).toContain('<title>Studio Kopwerk · Zien wat wérkt · AI voor ondernemers in Nederland</title>');
    expect(head).toContain('<link rel="canonical" href="https://www.studiokopwerk.nl/" />');
  });

  it('starts with the visitor’s work, then the maker and method, with a customer example', () => {
    const { html } = render('/');
    // The full stop is the amber dot, but a real one for screen readers and search
    expect(html).toMatch(/<h1[^>]*>Zien wat wérkt<span[^>]*><span class="sr-only">.<\/span>/);
    expect(html).toContain('Probeer het zelf · Alle gegevens zijn verzonnen');
    expect(html).toContain('Van spraakbericht naar offerte');
    expect(html).toContain('Ziekmelding');
    expect(html).toContain('Spraakmemo');
    expect(html).toContain('Winst');
    expect(html).toContain('Ik ontwerp en bouw websites');
    expect(html.indexOf('Je klant heeft alles al gemaild')).toBeGreaterThan(0);
    expect(html.indexOf('Je klant heeft alles al gemaild')).toBeLessThan(html.indexOf('Ik ontwerp en bouw websites'));
    expect(html).toContain('href="/aanpak#ai-training"');
    expect(render('/aanpak').html).toContain('id="ai-training"');
    expect(html).toContain('AI maakt, jij beslist.');
    expect(html).toContain('En dan weer opnieuw, tot het werkt');
    expect(html).not.toContain('Ik bouw en lever op');
    expect(html).toContain('aria-label="Kies een voorbeeld"');
    expect(html.indexOf('id="proberen"')).toBeLessThan(html.indexOf('id="knelt"'));
    const ids = ['knelt', 'martijn', 'werkwijze'];
    const positions = ids.map((id) => html.indexOf(`aria-labelledby="${id}"`));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(html).toContain('href="/over"');
    expect(html).toContain('href="/aanpak"');
    if (projects.length > 0) expect(html).toContain('Bekijk wat ik maakte');
    expect(html).not.toContain('<video');
    expect(html).not.toContain('Operatie Kopwerk');
    expect(html).not.toContain('Reken met mijn voorbeeld');
    if (projects.some((project) => project.slug === 'operatie-kopwerk')) {
      expect(render('/werk').html).toContain('Reken met mijn voorbeeld');
    }
    expect(html.split('Vertel waar het knelt').length - 1).toBeGreaterThanOrEqual(2);
    // The loop is a real list of the three steps; the frictions and their answers read without the script
    expect(html).toContain('aria-label="Hoe we werken"');
    expect(html).toContain('Jij beslist wat blijft');
    expect(html).toContain('Klanten bellen me voor een kopie van een factuur.');
    expect(html).toContain('Komt die bank nou de vijfde of de twaalfde?');
  });

  it('links to the XLABS film on Werk without embedding another player', () => {
    const { html } = render('/');
    const hasEmc = projects.some(project => project.slug === 'emc');
    expect(html.includes('href="/werk#emc"')).toBe(hasEmc);
    expect(html).not.toContain('<video');
  });

  it('renders the 404 page for unknown paths and keeps it out of search results', () => {
    const { html, head } = render('/bestaat-niet');
    expect(html).toContain('Hier is niets');
    expect(head).toContain('<meta name="robots" content="noindex" />');
    expect(head).not.toContain('rel="canonical"');
  });

  it('gives the theme toggle the same markup for every visitor', () => {
    const { html } = render('/');
    expect(html).toContain('Schakel naar donkere weergave');
    expect(html).toContain('Schakel naar lichte weergave');
  });
});

describe('aanpak', () => {
  it('answers practical questions before the method, ending in one call to action', () => {
    const { html, head } = render('/aanpak');
    expect(html).toMatch(/<h1[^>]*tabindex="-1"[^>]*>Zo werken we samen<\/h1>/i);
    const ids = ['verloop', 'vragen', 'werkwijze'];
    // Where it pinches is on Begin; Aanpak doesn't repeat it
    expect(html).not.toContain('aria-labelledby="knelt"');
    expect(html).toContain('We spreken vooraf af wat ik maak en wat het kost.');
    expect(html).not.toContain('500 exclusief btw');
    const positions = ids.map((id) => html.indexOf(`aria-labelledby="${id}"`));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(html).not.toContain('aria-labelledby="principes"');
    expect(html).toContain('Ik bouw het af en lever het op');
    expect(html).toContain('Spreken we alleen een proefversie af, dan stopt de opdracht daar.');
    expect(html).toContain('Jij kiest of je verder wilt');
    expect(html).not.toContain('online zetten');
    expect(html).not.toContain('prototype');
    expect(html).toContain('In de offerte staat de planning');
    expect(html).toContain('Vertel waar het knelt');
    expect(head).toContain('<title>Aanpak · Studio Kopwerk</title>');
    expect(head).toContain('<link rel="canonical" href="https://www.studiokopwerk.nl/aanpak" />');
  });

  it('is offered as a way on from the 404 page', () => {
    expect(render('/bestaat-niet').html).toMatch(/<a[^>]*href="\/aanpak"/);
  });
});

describe('header and footer', () => {
  it('links to Aanpak from every page and marks the current one', () => {
    expect(render('/').html).toMatch(/<a[^>]*href="\/aanpak"/);
    expect(render('/aanpak').html).toMatch(/<a[^>]*href="\/aanpak"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="\/aanpak"/);
  });

  it('links to Werk only while that page exists', () => {
    const hasWerk = routes.some((route) => route.meta.path === '/werk');
    expect(render('/').html.includes('href="/werk"')).toBe(hasWerk);
  });

  it('ends every page with one invitation: its own last line, the button and, smaller, the address', () => {
    const { html } = render('/');
    expect(html).toContain('Begin met één ding dat knelt.');
    expect(html).toContain('Of mail zelf');
    expect(html).toContain('href="mailto:hallo@studiokopwerk.nl?subject=Waar%20het%20knelt"');
    expect(html).toContain('KvK 42154955');
    // The hero, open invitation, slot and compact bar
    expect(html.split('aria-haspopup="dialog"').length - 1).toBe(4);
    expect(html).toContain('Waar was jij gisteren langer mee bezig dan je lief was?');
    if (projects.length > 0) expect(render('/werk').html).toContain('Wat zou jouw werk eenvoudiger maken?');
    expect(render('/over').html).toContain('Je mail komt bij mij binnen en ik lees hem zelf.');
    if (projects.length > 0) expect(render('/werk').html).toContain('Op de tekentafel');
  });
});

describe('privacy', () => {
  it('says what we keep, linked from the footer of every page', () => {
    const { html, head } = render('/privacy');
    expect(html).toMatch(/<h1[^>]*tabindex="-1"[^>]*>Wat ik bewaar<\/h1>/i);
    for (const service of ['ChatGPT van OpenAI', 'Gemini van Google', 'Claude van Anthropic', 'AI van Microsoft']) {
      expect(html).toContain(service);
    }
    // Martijn, 21 Dec 2026: none of the AI services he uses trains on his data
    expect(html).toContain('Geen van deze diensten traint zijn AI met je gegevens.');
    expect(render('/aanpak').html).toContain('De AI die ik gebruik, traint er niet mee.');
    expect(head).toContain('<link rel="canonical" href="https://www.studiokopwerk.nl/privacy" />');
    expect(render('/').html).toMatch(/<a[^>]*href="\/privacy"/);
  });
});

describe('voorwaarden', () => {
  it('shows the newest version, each version at its own address, linked from the footer', () => {
    const { html, head } = render('/voorwaarden');
    expect(html).toMatch(/<h1[^>]*tabindex="-1"[^>]*>Algemene voorwaarden<\/h1>/i);
    expect(html).toContain('Versie van 9 november 2026.');
    expect(html).toContain('id="artikel-12"');
    expect(html).toContain('href="#deel-b"');
    expect(head).toContain('<link rel="canonical" href="https://www.studiokopwerk.nl/voorwaarden" />');
    expect(render('/voorwaarden/2026-11-09').html).toContain('Rechtbank Noord-Nederland');
    expect(render('/').html).toMatch(/<a[^>]*href="\/voorwaarden"/);
  });
});

describe('werk', () => {
  const opdracht = (draft: boolean): Project => ({
    slug: 'x',
    number: '01',
    title: 't',
    client: 'k',
    date: '2026-01-01',
    draft,
    Text: () => null,
  });

  it('does not exist without opdrachten: no page, so no sitemap entry', () => {
    expect(buildRoutes([]).map((route) => route.meta.path)).not.toContain('/werk');
  });

  it('exists with only drafts (dev and previews), kept out of search results', () => {
    const werk = buildRoutes([opdracht(true)]).find((route) => route.meta.path === '/werk');
    expect(werk?.meta.noindex).toBe(true);
  });

  it('exists once an opdracht is published', () => {
    const werk = buildRoutes([opdracht(false)]).find((route) => route.meta.path === '/werk');
    expect(werk?.meta.noindex).toBe(false);
  });

  it.runIf(projects.length === 0)('renders /werk as the 404 page while there are none', () => {
    expect(render('/werk').html).toContain('Hier is niets');
  });

  // Tests run in dev mode, so drafts count too.
  it.skipIf(projects.length === 0)('renders every opdracht, with the first one beside the list', () => {
    const { html, head } = render('/werk');
    expect(html).toContain('Wat ik maakte');
    for (const project of projects) {
      expect(html).toContain(`id="opdracht-${project.slug}"`);
    }
    if (projects.length > 1) expect(html).toMatch(/role="tabpanel"[^>]*aria-labelledby="opdracht-/);
    // Every id once, also with a single opdracht shown in more than one layout
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
    expect(head).toContain('<title>Wat ik maakte · Studio Kopwerk</title>');
  });

  it.skipIf(projects.length === 0)('keeps a page of drafts out of search results', () => {
    const { head } = render('/werk');
    if (projects.every((project) => project.draft)) {
      expect(head).toContain('<meta name="robots" content="noindex" />');
    } else {
      expect(head).toContain('<link rel="canonical" href="https://www.studiokopwerk.nl/werk" />');
    }
  });
});

describe('routes', () => {
  it('treats a trailing slash as the same page', () => {
    expect(normalizePath('/werk/')).toBe('/werk');
    expect(normalizePath('/')).toBe('/');
    expect(findRoute('/').meta.path).toBe('/');
  });
});

describe('head tags', () => {
  it('escapes text so a title can never break out of its tag', () => {
    const head = renderHead({ path: '/x', title: 'A "quote" & <tag>', description: 'd' });
    expect(head).toContain('<title>A &quot;quote&quot; &amp; &lt;tag&gt;</title>');
    expect(head).toContain('content="A &quot;quote&quot; &amp; &lt;tag&gt;"');
  });
});

describe('over', () => {
  it('is published: on the live site and in search results, with or without opdrachten', () => {
    const over = buildRoutes([]).find((route) => route.meta.path === '/over');
    expect(over).toBeDefined();
    expect(over?.meta.noindex).toBeFalsy();
  });

  it('keeps personal experiments behind an optional disclosure, outside the business proof on Werk', () => {
    const over = render('/over').html;
    const werk = render('/werk').html;
    expect(over).toMatch(/<details(?![^>]*\sopen)[^>]*>[\s\S]*Bekijk wat ik voor mezelf maak[\s\S]*Mate[\s\S]*Zuipwijs[\s\S]*<\/details>/);
    expect(werk).not.toContain('Zuipwijs');
    expect(werk).not.toContain('Wat ik tussendoor maak');
  });
});
