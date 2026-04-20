import SchoolAnnee from "./SchoolAnnee";
import SchoolFilieres from "./SchoolFilieres";
import SchoolForm from "./SchoolForm";
import { request } from "@/utils/request";

type FiliereItem = {
  _id: string;
  designation: string;
};

type FacultyGroup = {
  _id: string;
  faculte: string;
  filieres: FiliereItem[];
};

export default async function SchoolAbout({ school }: { school: any }) {
  const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:5000/api/v1";
  const filieresRes = await request<{ data?: any[] }>({
    url: `${apiBaseUrl}/filieres/etablissements?etab=${encodeURIComponent(
      school.slug,
    )}`,
    cache: { key: `school:filieres:${school.slug}`, ttlMs: 60_000 },
  });

  const rawData = filieresRes.ok ? (filieresRes.data.data ?? []) : [];
  const looksLikeFlatFilieres =
    rawData.length > 0 &&
    typeof rawData[0]?._id === "string" &&
    typeof rawData[0]?.designation === "string" &&
    !Array.isArray(rawData[0]?.filieres);

  const facultyGroups: FacultyGroup[] = looksLikeFlatFilieres
    ? [
        {
          _id: "faculte-default",
          faculte: "Faculté",
          filieres: rawData
            .filter(
              (f: any) =>
                !!f && typeof f._id === "string" && typeof f.designation === "string",
            )
            .map((f: any) => ({ _id: f._id, designation: f.designation })),
        },
      ]
    : rawData
        .map((item: any, index: number) => ({
          _id: String(item?._id ?? item?.faculte ?? `faculte-${index}`),
          faculte: String(item?.faculte ?? "Faculté"),
          filieres: Array.isArray(item?.filieres)
            ? item.filieres
                .filter(
                  (f: any) =>
                    !!f && typeof f._id === "string" && typeof f.designation === "string",
                )
                .map((f: any) => ({
                  _id: f._id,
                  designation: f.designation,
                }))
            : [],
        }))
        .filter((item) => item.filieres.length > 0 || item.faculte.trim().length > 0);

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
      <SchoolFilieres facultyGroups={facultyGroups} school={school} />

      {/* Formulaire de Commande (E-Guichet) */}
      <SchoolForm school={school} />
    </div>
  );
}
