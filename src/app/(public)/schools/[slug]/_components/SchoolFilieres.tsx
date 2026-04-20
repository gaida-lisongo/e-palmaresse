// src/app/(public)/school/[slug]/_components/SchoolFilieres.tsx
"use client";

import { useSchoolContext } from "../_context/SchoolContext";
import {
  BookmarkIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useMemo, useState } from "react";
import { request } from "@/utils/request";
import { CogeAcad } from "@/utils/services/coge/CogeAcad";
import type { CogeSession } from "@/utils/services/coge/Coge";
import { School } from "@/utils/services/school/School";

type FiliereItem = {
  _id: string;
  designation: string;
};

type FacultyGroup = {
  _id: string;
  faculte: string;
  filieres: FiliereItem[];
};

type FacultyDraft = {
  faculte: string;
  filiereIds: string[];
};

export default function SchoolFilieres({
  facultyGroups,
  school,
}: {
  facultyGroups: FacultyGroup[];
  school: { _id?: string; slug?: string };
}) {
  const { activeFiliere, setActiveFiliere } = useSchoolContext();
  const [session, setSession] = useState<CogeSession | null>(null);
  const [allFilieres, setAllFilieres] = useState<FiliereItem[]>([]);
  const [localGroups, setLocalGroups] = useState<FacultyGroup[]>(facultyGroups);
  const [openFaculties, setOpenFaculties] = useState<Set<string>>(new Set());
  const [editMode, setEditMode] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, FacultyDraft>>({});
  const [newFaculte, setNewFaculte] = useState("");
  const [selectedForNew, setSelectedForNew] = useState<Set<string>>(new Set());
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLocalGroups(facultyGroups);
    setOpenFaculties((prev) => {
      if (prev.size) return prev;
      if (!facultyGroups.length) return new Set();
      return new Set([facultyGroups[0]._id]);
    });
  }, [facultyGroups]);

  useEffect(() => {
    setDrafts(
      localGroups.reduce<Record<string, FacultyDraft>>((acc, faculty) => {
        acc[faculty._id] = {
          faculte: faculty.faculte,
          filiereIds: faculty.filieres.map((item) => item._id),
        };
        return acc;
      }, {}),
    );
  }, [localGroups]);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const sessionRes = await request<{ data: CogeSession }>({
        url: "/api/coge/auth",
      });
      if (!cancelled && sessionRes.ok) {
        setSession(sessionRes.data.data);
      }

      const schoolService = new School();
      try {
        const fetched = await schoolService.fetchFilieres();
        if (!cancelled && Array.isArray(fetched)) {
          setAllFilieres(
            fetched
              .filter(
                (item): item is FiliereItem =>
                  !!item &&
                  typeof item === "object" &&
                  typeof (item as FiliereItem)._id === "string" &&
                  typeof (item as FiliereItem).designation === "string",
              )
              .map((item) => ({ _id: item._id, designation: item.designation })),
          );
        }
      } catch {
        // Le composant reste fonctionnel meme si le catalogue global echoue.
      }
    };

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const canEditThisSchool = useMemo(() => {
    if (!session?.etablissement) return false;
    const sessionEtab = session.etablissement as { _id?: string; slug?: string };
    const privilege = String((session as any)?.coge?.privilege ?? "").toLowerCase();
    const isAcadPrivilege =
      !privilege ||
      privilege.includes("acad") ||
      privilege.includes("academique");

    return (
      isAcadPrivilege &&
      ((school._id && sessionEtab._id === school._id) ||
        (school.slug && sessionEtab.slug === school.slug))
    );
  }, [session, school._id, school.slug]);

  const filiereCatalog = useMemo(() => {
    const map = new Map<string, FiliereItem>();
    for (const item of allFilieres) {
      map.set(item._id, item);
    }
    for (const faculty of localGroups) {
      for (const item of faculty.filieres) {
        map.set(item._id, item);
      }
    }
    return map;
  }, [allFilieres, localGroups]);

  const assignedFiliereIds = useMemo(() => {
    const ids = new Set<string>();
    for (const faculty of localGroups) {
      for (const filiere of faculty.filieres) {
        ids.add(filiere._id);
      }
    }
    return ids;
  }, [localGroups]);

  const availableFilieres = useMemo(
    () => allFilieres.filter((f) => !assignedFiliereIds.has(f._id)),
    [allFilieres, assignedFiliereIds],
  );

  function toggleAccordion(facultyId: string) {
    setOpenFaculties((prev) => {
      const next = new Set(prev);
      if (next.has(facultyId)) next.delete(facultyId);
      else next.add(facultyId);
      return next;
    });
  }

  function toggleSelectForNew(filiereId: string) {
    setSelectedForNew((prev) => {
      const next = new Set(prev);
      if (next.has(filiereId)) next.delete(filiereId);
      else next.add(filiereId);
      return next;
    });
  }

  function updateDraftName(facultyId: string, value: string) {
    setDrafts((prev) => ({
      ...prev,
      [facultyId]: {
        faculte: value,
        filiereIds: prev[facultyId]?.filiereIds ?? [],
      },
    }));
  }

  function toggleDraftFiliere(facultyId: string, filiereId: string) {
    setDrafts((prev) => {
      const draft = prev[facultyId];
      if (!draft) return prev;
      const ids = new Set(draft.filiereIds);
      if (ids.has(filiereId)) ids.delete(filiereId);
      else ids.add(filiereId);
      return {
        ...prev,
        [facultyId]: {
          ...draft,
          filiereIds: Array.from(ids),
        },
      };
    });
  }

  async function handleCreateFaculty() {
    if (!session) return;
    const faculte = newFaculte.trim();
    const filieres = Array.from(selectedForNew);

    if (!faculte.length) {
      setError("Le nom de la faculté est requis.");
      return;
    }
    if (!filieres.length) {
      setError("Sélectionnez au moins une filière.");
      return;
    }

    setIsSaving(true);
    setError(null);
    try {
      const service = new CogeAcad();
      service.setSession(session);
      const res = await service.createFaculte({
        faculte,
        filieres,
      });

      const newId =
        typeof res?.data?._id === "string" ? res.data._id : `tmp-${Date.now()}`;
      const filieresData = filieres
        .map((id) => filiereCatalog.get(id))
        .filter((item): item is FiliereItem => !!item);

      setLocalGroups((prev) => [
        ...prev,
        {
          _id: newId,
          faculte,
          filieres: filieresData,
        },
      ]);
      setOpenFaculties((prev) => new Set([...prev, newId]));
      setSelectedForNew(new Set());
      setNewFaculte("");
    } catch {
      setError("Impossible de créer la faculté.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleSaveFaculty(facultyId: string) {
    if (!session) return;
    const draft = drafts[facultyId];
    if (!draft) return;

    if (!draft.faculte.trim()) {
      setError("Le nom de la faculté est requis.");
      return;
    }

    setIsSaving(true);
    setError(null);
    try {
      const service = new CogeAcad();
      service.setSession(session);
      await service.updateFaculte(facultyId, {
        faculte: draft.faculte.trim(),
        filieres: draft.filiereIds,
      });

      const updatedFilieres = draft.filiereIds
        .map((id) => filiereCatalog.get(id))
        .filter((item): item is FiliereItem => !!item);

      setLocalGroups((prev) =>
        prev.map((faculty) =>
          faculty._id === facultyId
            ? {
                ...faculty,
                faculte: draft.faculte.trim(),
                filieres: updatedFilieres,
              }
            : faculty,
        ),
      );
    } catch {
      setError("Impossible de mettre à jour cette faculté.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteFaculty(facultyId: string) {
    if (!session) return;
    setIsSaving(true);
    setError(null);
    try {
      const service = new CogeAcad();
      service.setSession(session);
      await service.deleteFaculte(facultyId);

      setLocalGroups((prev) => prev.filter((faculty) => faculty._id !== facultyId));
      setOpenFaculties((prev) => {
        const next = new Set(prev);
        next.delete(facultyId);
        return next;
      });
    } catch {
      setError("Impossible de supprimer cette faculté.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteFiliere(facultyId: string, filiereId: string) {
    if (!session) return;
    setIsSaving(true);
    setError(null);
    try {
      const service = new CogeAcad();
      service.setSession(session);
      await service.delete(filiereId);

      setLocalGroups((prev) => {
        const updated = prev
          .map((faculty) =>
            faculty._id === facultyId
              ? {
                  ...faculty,
                  filieres: faculty.filieres.filter((f) => f._id !== filiereId),
                }
              : faculty,
          )
          .filter((faculty) => faculty.filieres.length > 0);
        return updated;
      });

      if (activeFiliere === filiereId) {
        setActiveFiliere(null);
      }
    } catch {
      setError("Suppression impossible pour cette filière.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="rounded-2xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2">
      <div className="mb-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BookmarkIcon className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-dark dark:text-white">
            Facultés & Filières
          </h3>
        </div>
        {canEditThisSchool && (
          <button
            type="button"
            onClick={() => setEditMode((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${
              editMode
                ? "bg-primary text-white"
                : "bg-gray-2 text-dark hover:bg-stroke dark:bg-dark-3 dark:text-dark-6"
            }`}
          >
            <PencilSquareIcon className="h-4 w-4" />
            {editMode ? "Fermer l'édition" : "Mode édition"}
          </button>
        )}
      </div>

      {canEditThisSchool && editMode && (
        <div className="mb-5 space-y-4 rounded-2xl border border-stroke bg-gradient-to-br from-primary/[0.07] to-white p-4 dark:border-dark-3 dark:from-primary/[0.15] dark:to-dark-2">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-dark-5 dark:text-dark-6">
              Nouvelle faculté
            </label>
            <input
              type="text"
              value={newFaculte}
              onChange={(e) => setNewFaculte(e.target.value)}
              placeholder="Ex: Faculté des Sciences"
              className="w-full rounded-xl border border-stroke bg-white px-4 py-3 text-sm font-semibold text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark dark:text-white"
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-dark-5 dark:text-dark-6">
              Filières à associer
            </p>
            {availableFilieres.length ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {availableFilieres.map((item) => {
                  const selected = selectedForNew.has(item._id);
                  return (
                    <button
                      key={item._id}
                      type="button"
                      onClick={() => toggleSelectForNew(item._id)}
                      className={`rounded-xl border px-3 py-2 text-left text-sm font-semibold transition ${
                        selected
                          ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                          : "border-stroke bg-white text-dark hover:border-primary/60 dark:border-dark-3 dark:bg-dark dark:text-white"
                      }`}
                    >
                      {item.designation}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="rounded-xl bg-gray-2 px-3 py-2 text-sm font-medium text-dark-5 dark:bg-dark-3 dark:text-dark-6">
                Toutes les filières disponibles sont déjà affectées.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-dark-5 dark:text-dark-6">
              {selectedForNew.size} filière(s) sélectionnée(s)
            </p>
            <button
              type="button"
              onClick={handleCreateFaculty}
              disabled={isSaving || !newFaculte.trim() || !selectedForNew.size}
              className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Créer la faculté
            </button>
          </div>
          {error && <p className="text-xs font-medium text-red-500">{error}</p>}
        </div>
      )}

      <div className="space-y-2">
        <button
          onClick={() => setActiveFiliere(null)}
          className={`flex w-full items-center justify-between rounded-xl p-3 text-sm font-bold transition-all ${
            activeFiliere === null
              ? "bg-primary text-white"
              : "bg-gray-2 text-dark-5 hover:bg-stroke dark:bg-dark-3 dark:text-dark-6"
          }`}
        >
          <span>Toutes les offres</span>
          {activeFiliere === null && <ChevronRightIcon className="h-4 w-4" />}
        </button>

        {localGroups.length ? (
          localGroups.map((faculty) => {
            const opened = openFaculties.has(faculty._id);
            const draft = drafts[faculty._id];
            const selectedIds = new Set(draft?.filiereIds ?? []);
            const draftChoices = [
              ...faculty.filieres,
              ...availableFilieres.filter(
                (item) => !faculty.filieres.some((f) => f._id === item._id),
              ),
            ];

            return (
              <div
                key={faculty._id}
                className="overflow-hidden rounded-2xl border border-stroke bg-gray-2 dark:border-dark-3 dark:bg-dark-3"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faculty._id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-white px-2 py-1 text-[10px] font-black uppercase tracking-wider text-primary dark:bg-dark">
                      Faculté
                    </span>
                    <span className="text-sm font-extrabold text-dark dark:text-white">
                      {faculty.faculte}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">
                      {faculty.filieres.length}
                    </span>
                    <ChevronDownIcon
                      className={`h-4 w-4 text-dark-5 transition-transform ${opened ? "rotate-180" : ""}`}
                    />
                  </div>
                </button>

                {opened && (
                  <div className="space-y-2 border-t border-stroke px-3 py-3 dark:border-dark-4">
                    {canEditThisSchool && editMode && draft ? (
                      <div className="mb-2 space-y-2 rounded-xl border border-stroke bg-white p-3 dark:border-dark-4 dark:bg-dark-2">
                        <input
                          type="text"
                          value={draft.faculte}
                          onChange={(e) => updateDraftName(faculty._id, e.target.value)}
                          className="w-full rounded-lg border border-stroke bg-white px-3 py-2 text-sm font-semibold text-dark outline-none focus:border-primary dark:border-dark-4 dark:bg-dark dark:text-white"
                        />
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {draftChoices.map((item) => (
                            <button
                              key={`${faculty._id}-${item._id}`}
                              type="button"
                              onClick={() => toggleDraftFiliere(faculty._id, item._id)}
                              className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition ${
                                selectedIds.has(item._id)
                                  ? "border-primary bg-primary text-white"
                                  : "border-stroke bg-gray-2 text-dark hover:border-primary/60 dark:border-dark-4 dark:bg-dark dark:text-dark-6"
                              }`}
                            >
                              {item.designation}
                            </button>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveFaculty(faculty._id)}
                            disabled={isSaving}
                            className="rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Sauvegarder
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteFaculty(faculty._id)}
                            disabled={isSaving}
                            className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Supprimer la faculté
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {faculty.filieres.map((filiere) => (
                      <div key={filiere._id} className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveFiliere(filiere._id)}
                          className={`flex flex-1 items-center justify-between rounded-xl p-3 text-sm font-bold transition-all ${
                            activeFiliere === filiere._id
                              ? "bg-primary text-white shadow-lg shadow-primary/20"
                              : "bg-white text-dark-5 hover:bg-stroke dark:bg-dark-2 dark:text-dark-6"
                          }`}
                        >
                          <span className="line-clamp-1 text-left">{filiere.designation}</span>
                          {activeFiliere === filiere._id && (
                            <ChevronRightIcon className="h-4 w-4" />
                          )}
                        </button>

                        {canEditThisSchool && editMode && (
                          <button
                            type="button"
                            onClick={() => handleDeleteFiliere(faculty._id, filiere._id)}
                            disabled={isSaving}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-red-500/20 dark:text-red-300 dark:hover:bg-red-500/30"
                            title="Supprimer cette filière de l'établissement"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="rounded-2xl border border-dashed border-stroke px-4 py-6 text-center dark:border-dark-3">
            <p className="text-sm font-semibold text-dark-5 dark:text-dark-6">
              Aucune faculté n'est encore définie pour cet établissement.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
