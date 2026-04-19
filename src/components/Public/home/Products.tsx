export default function Products() {
  return (
    <section className="bg-gray-2 py-16 dark:bg-[#020d1a]">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-8 text-center text-2xl font-bold">
          Années académiques disponibles
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[2022, 2023, 2024].map((year) => (
            <div
              key={year}
              className="rounded-lg border bg-white p-6 dark:bg-dark-2"
            >
              <h3 className="mb-2 text-xl font-bold">{year}</h3>
              <p className="mb-4 text-sm text-dark-4">
                Demande de diplômes et documents
              </p>

              <button className="rounded bg-primary px-4 py-2 text-white">
                Faire une demande
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
