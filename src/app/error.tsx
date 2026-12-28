"use client"; // Error boundaries must be Client Components

type ErrorPageProps = {
  retry: () => void;
};

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <main className="mx-auto w-full max-w-7xl p-4">
      <h1 className="mb-2 text-2xl font-bold">Something went wrong</h1>
      <p className="mb-4">We could not load the products.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="cursor-pointer rounded border px-4 py-2"
      >
        Try again
      </button>
    </main>
  );
}
