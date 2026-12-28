type PromoBannerProps = {
  title: string;
};

export function PromoBanner({ title }: PromoBannerProps) {
  return (
    <section className="rounded border-2 border-dashed border-sky-400 bg-sky-100 px-4 py-10 text-center text-gray-900">
      <h2 className="text-xl font-bold">{title}</h2>
    </section>
  );
}
