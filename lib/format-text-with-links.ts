type TextLink = {
  text: string;
  href: string;
};

export function formatTextWithLinks(text: string, links: TextLink[] = []) {
  if (links.length === 0) {
    return [text];
  }

  const parts: Array<string | { text: string; href: string }> = [];
  let remaining = text;

  for (const link of links) {
    const index = remaining.indexOf(link.text);
    if (index === -1) {
      continue;
    }

    if (index > 0) {
      parts.push(remaining.slice(0, index));
    }

    parts.push(link);
    remaining = remaining.slice(index + link.text.length);
  }

  if (remaining) {
    parts.push(remaining);
  }

  return parts;
}
