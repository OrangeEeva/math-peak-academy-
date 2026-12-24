import katex from 'katex';

export function Formula({ tex, block = false }: { tex: string; block?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: block, throwOnError: false });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathText({ text }: { text: string }) {
  return <>{text.split(/\$([^$]+)\$/).map((part, i) => (i % 2 ? <Formula key={i} tex={part} /> : part))}</>;
}
