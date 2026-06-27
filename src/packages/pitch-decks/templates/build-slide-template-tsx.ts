/** Builds a default 1920×1080 slide TSX string with heading and body lines. */
export const buildSlideTemplateTsx = (heading: string, lines: string[]): string => {
  const body = lines
    .map((line) => `<p className="mt-4 text-2xl text-gray-700">${line}</p>`)
    .join('\n      ');
  return `export default function Slide() {
  return (
    <div className="flex h-[1080px] w-[1920px] flex-col justify-center bg-white px-24 py-16">
      <h1 className="text-5xl font-bold text-gray-900">${heading}</h1>
      ${body}
    </div>
  );
}`;
};

export const buildBlankSlideTemplateTsx = (): string =>
  buildSlideTemplateTsx('Untitled slide', ['Add your content here.']);
