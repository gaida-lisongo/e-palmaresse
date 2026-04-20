import { School } from "@/utils/services/school/School";
import SchoolAnnee from "./SchoolAnnee";
import SchoolFilieres from "./SchoolFilieres";
import SchoolForm from "./SchoolForm";

export default async function SchoolAbout({ school }: { school: any }) {
  const model = new School();
  const filieres = await model.fetcFilieresEtab(school.slug);
  console.log("All filiere of this etabs ", filieres);
  return (
    <div className="flex flex-col gap-8">
      {/* Description Rapide */}
      <section
        id="about"
        className="rounded-2xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
      >
        <h3 className="mb-4 text-xl font-bold text-dark dark:text-white">
          Localisation :{" "}
          {school?.province?._id
            ? school?.province?.designation
            : school?.province}
        </h3>
        {school.isVerified
          ? "Cet établissement est officiellement reconnu par le Ministère de l'ESU. Les diplômes délivrés sont conformes aux normes nationales."
          : "La vérification administrative de cet établissement est en cours. Les usagers sont priés de consulter le Secrétariat Général pour plus de détails."}
      </section>

      {/* Sélecteur d'Année (Pilote le contexte) */}
      <SchoolAnnee />

      {/* Liste des Filières (Filtre les programmes à gauche) */}
      <SchoolFilieres school={school} />

      {/* Formulaire de Commande (E-Guichet) */}
      <SchoolForm />
    </div>
  );
}
