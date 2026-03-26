type ContentBodyProps = {
  paragraphs: string[];
};

export function ContentBody({ paragraphs }: ContentBodyProps) {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl space-y-4 px-4 text-slate-700 md:px-6">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="leading-8">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
