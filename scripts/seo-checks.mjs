import { parse } from 'parse5';

function findAll(node, tagName) {
  return [
    ...(node.tagName === tagName ? [node] : []),
    ...(node.childNodes || []).flatMap((child) => findAll(child, tagName)),
  ];
}

const attr = (node, name) => node?.attrs?.find((item) => item.name === name)?.value;
const text = (node) =>
  node?.value ?? (node?.tagName === 'br' ? '\n' : (node?.childNodes || []).map(text).join(''));

function matchesText(section, body) {
  const expected = body.replace(/\r\n?/g, '\n').split(/\n{2,}/);
  const paragraphs = findAll(section, 'p');
  return (
    paragraphs.length === expected.length &&
    paragraphs.every((paragraph, i) => {
      const stanza = expected[i];
      return (
        text(paragraph) === stanza &&
        findAll(paragraph, 'br').length === stanza.split('\n').length - 1
      );
    })
  );
}

export function checkPage(html, canonical, work) {
  const page = parse(html);
  const errors = [];
  const links = findAll(page, 'link').filter((node) => attr(node, 'rel') === 'canonical');
  if (links.length !== 1 || attr(links[0], 'href') !== canonical)
    errors.push('canonique incorrecte');
  if (!text(findAll(page, 'title')[0]).trim()) errors.push('titre absent');
  const headings = findAll(page, 'h1');
  if (headings.length !== 1 || !text(headings[0]).trim())
    errors.push('H1 principal absent ou dupliqué');
  const description = findAll(page, 'meta').find((node) => attr(node, 'name') === 'description');
  if (!attr(description, 'content')?.trim()) errors.push('description absente');

  const jsonLd = findAll(page, 'script').find(
    (node) => attr(node, 'type') === 'application/ld+json'
  );
  try {
    const data = JSON.parse(text(jsonLd));
    const entities = Array.isArray(data) ? data : [data];
    if (
      !entities.some(
        (entity) =>
          entity?.['@context'] === 'https://schema.org' &&
          entity['@type'] &&
          entity.url === canonical
      )
    )
      errors.push('JSON-LD incomplet ou URL incorrecte');
  } catch {
    errors.push('JSON-LD illisible');
  }

  if (work) {
    const sections = findAll(page, 'section');
    for (const [language, body] of Object.entries(work.text)) {
      if (!body?.trim()) continue;
      const translations = sections.filter((node) => attr(node, 'data-lang') === language);
      if (translations.length !== 1 || !matchesText(translations[0], body))
        errors.push(`texte ${language} différent`);
      if (translations.length && attr(translations[0], 'lang') !== language)
        errors.push(`langue ${language} incorrecte`);
    }
  }
  return errors;
}
