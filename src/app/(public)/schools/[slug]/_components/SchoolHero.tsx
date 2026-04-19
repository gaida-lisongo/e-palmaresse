export default function SchoolHero({ school }: any) {
  return (
    <section className="bg-gradient-to-r from-primary to-blue-500 py-20 text-white">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-4xl font-bold">
          Bienvenue à {school?.designation}
        </h2>

        <p className="mt-4 opacity-90">
          Plateforme académique structurée pour la gestion des formations
        </p>
      </div>
    </section>
  );
}
