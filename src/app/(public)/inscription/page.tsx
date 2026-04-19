import { PublicBreadcrumb } from "@/components/Public/Breadcrumb";
import { Loader } from "@/components/Public/Loader";
import { ProcessSteps } from "@/components/Public/ProcessSteps";
import CogeOnboarding from "@/components/Public/inscription/CogeOnboarding";
import { EtablissementModel } from "@/lib/Models/EtablissementModel";

export default async function InscriptionPage() {
  const model = new EtablissementModel();

  let provinces = [];

  try {
    provinces = await model.readData();
  } catch (e) {
    return (
      <Loader fullScreen message="Erreur lors du chargement des provinces" />
    );
  }

  if (!provinces || provinces.length === 0) {
    return <Loader fullScreen message="Aucune province disponible" />;
  }

  return (
    <>
      {/* BREADCRUMB */}
      <PublicBreadcrumb
        title="Création d’un établissement"
        image="/images/cover/cover-01.png"
        items={[{ label: "Accueil" }, { label: "Inscription" }]}
      />

      {/* MAIN CONTENT */}
      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* PROCESS */}
            <div className="flex justify-center">
              <div className="w-full max-w-xs">
                <ProcessSteps
                  steps={[
                    {
                      title: "Créer l’établissement",
                      description:
                        "Renseignez les informations et sélectionnez une province.",
                    },
                    {
                      title: "Créer le responsable",
                      description: "Ajoutez les informations du gestionnaire.",
                    },
                    {
                      title: "Validation ministère",
                      description: "Votre demande sera validée.",
                    },
                  ]}
                />
              </div>
            </div>

            {/* FORM */}
            <div className="lg:col-span-2">
              <CogeOnboarding provinces={provinces} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
