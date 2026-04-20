"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  XMarkIcon,
  ArrowRightOnRectangleIcon,
  BuildingLibraryIcon,
  UserCircleIcon,
  TrashIcon,
  Cog6ToothIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { CogeDg } from "@/utils/services/coge/CogeDg";
import { UserModel } from "@/lib/Models/UserModel";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { request } from "@/utils/request";

type MemberForm = {
  matricule: string;
  grade: string;
  nom: string;
  email: string;
  date_naissance: string;
  sexe: "M" | "F";
  nationalite: string;
  telephone: string;
  privilege: string;
};

const DEFAULT_MEMBER_FORM: MemberForm = {
  matricule: "",
  grade: "",
  nom: "",
  email: "",
  date_naissance: "",
  sexe: "M",
  nationalite: "Congolaise",
  telephone: "",
  privilege: "AB",
};

export default function UserAccountModal({
  open,
  onClose,
  session,
}: {
  open: boolean;
  onClose: () => void;
  session: any;
}) {
  const [localSession, setLocalSession] = useState<any>(session);
  const [members, setMembers] = useState<any[]>([]);
  const [authId, setAuthId] = useState<string>("");
  const [profile, setProfile] = useState({
    nom: "",
    email: "",
    date_naissance: "",
    telephone: "",
    nationalite: "",
    sexe: "M" as "M" | "F",
    grade: "",
  });
  const [memberForm, setMemberForm] = useState<MemberForm>(DEFAULT_MEMBER_FORM);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingMember, setSavingMember] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"dashboard" | "profile" | "committee">("dashboard");
  const [cogeRows, setCogeRows] = useState<any[]>([]);
  const [loadingCoge, setLoadingCoge] = useState(false);
  const [updatingPrivilegeId, setUpdatingPrivilegeId] = useState<string | null>(null);

  useEffect(() => {
    setLocalSession(session);
  }, [session]);

  const user = localSession?.user;
  const etablissement = localSession?.etablissement;
  const privilege = useMemo(
    () => String(localSession?.coge?.privilege ?? "").toLowerCase(),
    [localSession],
  );
  const canManageMembers = privilege === "dg";

  useEffect(() => {
    if (!user) return;
    setProfile({
      nom: user?.identity?.nom || "",
      email: user?.identity?.email || "",
      date_naissance: user?.identity?.date_naissance || "",
      telephone: user?.identity?.telephone || "",
      nationalite: user?.identity?.nationalite || "Congolaise",
      sexe: user?.identity?.sexe || "M",
      grade: user?.grade || "",
    });
  }, [user]);

  const loadCoges = useCallback(async () => {
    if (!etablissement?.slug) return;
    setLoadingCoge(true);
    try {
      const result = await request<{ data?: any[] }>({
        url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/coge/etab/${etablissement.slug}`,
        cache: { key: `coge-${etablissement.slug}`, ttlMs: 10000 },
      });
      if (!result.ok) throw new Error(result.error.message);
      const payload = result.data;
      setCogeRows(Array.isArray(payload?.data) ? payload.data : []);
    } catch (error) {
      setCogeRows([]);
    } finally {
      setLoadingCoge(false);
    }
  }, [etablissement?.slug]);

  useEffect(() => {
    if (!open) return;
    loadCoges();
  }, [open, loadCoges]);

  useEffect(() => {
    if (!open || !canManageMembers || activeTab !== "committee") return;
    let cancelled = false;

    const loadMembers = async () => {
      setLoadingMembers(true);
      try {
        const model = new UserModel();
        let cogeAuthId =
          user?.autorisations?.[0]?.auth_id?._id ||
          user?.autorisations?.[0]?.auth_id ||
          "";

        if (!cogeAuthId) {
          const auths = await model.readData();
          const cogeAuth = (auths || []).find(
            (item: any) =>
              String(item?.designation || "").toLowerCase().includes("coge") ||
              String(item?.slug || "").toLowerCase().includes("coge"),
          );
          cogeAuthId = cogeAuth?._id || "";
        }

        if (!cogeAuthId) {
          setMessage("Autorisation COGE introuvable.");
          setLoadingMembers(false);
          return;
        }

        const users = await model.getUsers(cogeAuthId);
        if (!cancelled) {
          setAuthId(cogeAuthId);
          setMembers(Array.isArray(users) ? users : []);
        }
      } catch (error) {
        if (!cancelled) {
          setMembers([]);
        }
      } finally {
        if (!cancelled) setLoadingMembers(false);
      }
    };

    loadMembers();
    return () => {
      cancelled = true;
    };
  }, [open, canManageMembers, user, activeTab]);

  if (!localSession) return null;

  const handleLogout = async () => {
    await fetch("/api/coge/auth", { method: "DELETE" });
    window.location.href = "/";
  };

  const handleSaveProfile = async () => {
    if (!user?._id) return;
    setSavingProfile(true);
    setMessage(null);
    try {
      const model = new UserModel();
      const updated = await model.updateUser(user._id, {
        grade: profile.grade,
        identity: {
          nom: profile.nom,
          email: profile.email,
          date_naissance: profile.date_naissance,
          telephone: profile.telephone,
          nationalite: profile.nationalite,
          sexe: profile.sexe,
        },
      });

      const nextSession = {
        ...(localSession || {}),
        user: {
          ...(localSession?.user || {}),
          ...updated,
          identity: {
            ...(localSession?.user?.identity || {}),
            ...updated?.identity,
          },
        },
      };

      setLocalSession(nextSession);
      await fetch("/api/coge/auth", {
        method: "PATCH",
        body: JSON.stringify(nextSession),
      });
      setMessage("Profil mis à jour.");
    } catch (error) {
      setMessage("Erreur lors de la mise à jour du profil.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddMember = async () => {
    if (!etablissement?._id) return;
    setSavingMember(true);
    setMessage(null);
    try {
      const dg = new CogeDg();

      const newUser = await dg.createUser({
        matricule: memberForm.matricule,
        grade: memberForm.grade,
        identity: {
          nom: memberForm.nom,
          email: memberForm.email,
          date_naissance: memberForm.date_naissance,
          nationalite: memberForm.nationalite,
          sexe: memberForm.sexe,
          telephone: memberForm.telephone,
        },
        autorisations: authId
          ? [
            {
              auth_id: authId,
            },
          ]
          : [],
      });

      await dg.createCoge(
        newUser?._id,
        etablissement._id,
        dg.generateSecret(),
        memberForm.privilege || "AB",
      );

      await loadCoges();
      setMembers((prev) => [...prev, newUser]);
      setMemberForm(DEFAULT_MEMBER_FORM);
      setMessage("Membre ajouté au comité avec succès.");
    } catch (error) {
      setMessage("Erreur lors de l'ajout du membre.");
    } finally {
      setSavingMember(false);
    }
  };

  const handleDeleteMember = async (memberId: string) => {
    setMessage(null);
    try {
      const model = new UserModel();
      await model.deleteUser(memberId);
      setMembers((prev) => prev.filter((item) => item._id !== memberId));
      setMessage("Membre supprimé.");
    } catch {
      setMessage("Suppression impossible.");
    }
  };

  const handleChangePrivilege = async (cogeId: string, nextPrivilege: string) => {
    if (!cogeId) return;
    setUpdatingPrivilegeId(cogeId);
    setMessage(null);
    try {
      const dg = new CogeDg();
      await dg.updateCogePrivilege(cogeId, nextPrivilege);
      setCogeRows((prev) =>
        prev.map((item) =>
          item._id === cogeId ? { ...item, privilege: nextPrivilege } : item,
        ),
      );
      setMessage("Privilège mis à jour.");
    } catch {
      setMessage("Échec de la mise à jour du privilège.");
    } finally {
      setUpdatingPrivilegeId(null);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[1001] bg-dark/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-y-0 right-0 z-[1002] flex w-full max-w-3xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex h-full w-full flex-col bg-white shadow-2xl dark:bg-dark-2">
              <div className="flex items-center justify-between border-b border-stroke p-8 dark:border-dark-3">
                <h2 className="text-2xl font-black uppercase italic">
                  Mon Compte <span className="text-primary">COGE</span>
                </h2>
                <button
                  onClick={onClose}
                  className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-dark-3"
                >
                  <XMarkIcon className="h-7 w-7" />
                </button>
              </div>

              <div className="custom-scrollbar flex-1 space-y-6 overflow-y-auto p-8">
                <section className="rounded-[2rem] bg-primary p-6 text-white shadow-xl">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <BuildingLibraryIcon className="h-7 w-7" />
                      <h3 className="text-lg font-bold">Établissement géré</h3>
                    </div>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase">
                      {privilege.toUpperCase() || "ACTIF"}
                    </span>
                  </div>

                  <h4 className="text-2xl font-black uppercase italic">
                    {etablissement?.designation}
                  </h4>
                  <p className="mb-5 font-medium opacity-80">Code NNI: {etablissement?.nni}</p>

                  <Link
                    href={`/schools/${etablissement?.slug}`}
                    onClick={onClose}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-black uppercase text-primary transition-transform hover:scale-[1.02]"
                  >
                    Accéder au portail institutionnel
                  </Link>
                </section>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${activeTab === "dashboard" ? "bg-primary text-white" : "bg-gray-2 text-dark dark:bg-dark"}`}
                  >
                    <Cog6ToothIcon className="h-5 w-5" />
                    Tableau de bord
                  </button>
                  <button
                    onClick={() => setActiveTab("profile")}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${activeTab === "profile" ? "bg-primary text-white" : "bg-gray-2 text-dark dark:bg-dark"}`}
                  >
                    <UserCircleIcon className="h-5 w-5" />
                    Profil
                  </button>
                  {canManageMembers && (
                    <button
                      onClick={() => setActiveTab("committee")}
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${activeTab === "committee" ? "bg-primary text-white" : "bg-gray-2 text-dark dark:bg-dark"}`}
                    >
                      <UserGroupIcon className="h-5 w-5" />
                      Comité de Gestion
                    </button>
                  )}
                </div>

                {activeTab === "dashboard" && (
                  <div className="space-y-6">

                    <section className="rounded-2xl border border-stroke bg-white p-4 shadow-sm dark:border-dark-3 dark:bg-dark-2">
                      <div className="mb-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-wide text-dark-5">
                            Comité de Gestion
                          </p>
                          <h3 className="text-lg font-bold text-dark dark:text-white">
                            Membre(s) associé(s) à {etablissement?.slug}
                          </h3>
                        </div>
                        <button
                          onClick={loadCoges}
                          className="rounded-lg border border-stroke px-3 py-2 text-xs font-semibold hover:bg-gray-2 dark:border-dark-3 dark:hover:bg-dark"
                        >
                          Rafraîchir
                        </button>
                      </div>

                      <div className="rounded-xl border border-stroke dark:border-dark-3">
                        <Table className="min-w-[700px]">
                          <TableHeader>
                            <TableRow>
                              <TableHead>Membre</TableHead>
                              <TableHead>Matricule</TableHead>
                              <TableHead>Grade</TableHead>
                              <TableHead>Privilège</TableHead>
                              <TableHead>Téléphone</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {loadingCoge && (
                              <TableRow>
                                <TableCell colSpan={6} className="text-center text-sm text-dark-5">
                                  Chargement...
                                </TableCell>
                              </TableRow>
                            )}
                            {!loadingCoge && cogeRows.length === 0 && (
                              <TableRow>
                                <TableCell colSpan={6} className="text-center text-sm text-dark-5">
                                  Aucun membre enregistré.
                                </TableCell>
                              </TableRow>
                            )}
                            {!loadingCoge &&
                              cogeRows.map((item) => {
                                const membre = item?.user_id || {};
                                const identity = membre?.identity || {};
                                return (
                                  <TableRow key={item._id}>
                                    <TableCell className="font-semibold text-dark dark:text-white">
                                      <div>
                                        <p>{identity.nom || "—"}</p>
                                        <span>{identity.email || "—"}</span>
                                      </div>
                                    </TableCell>
                                    <TableCell className="text-sm text-dark-5">
                                      {membre.matricule || "—"}
                                    </TableCell>
                                    <TableCell className="text-sm text-dark-5">
                                      {membre.grade || "—"}
                                    </TableCell>
                                    <TableCell>
                                      {canManageMembers ? (
                                        <select
                                          value={item.privilege || "DG"}
                                          onChange={(e) =>
                                            handleChangePrivilege(item._id, e.target.value)
                                          }
                                          disabled={updatingPrivilegeId === item._id}
                                          className="rounded-lg border border-stroke bg-gray-2 px-2 py-1 text-xs font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                                        >
                                          <option value="DG">DG</option>
                                          <option value="ACAD">ACAD</option>
                                          <option value="AB">AB</option>
                                        </select>
                                      ) : (
                                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                                          {item.privilege}
                                        </span>
                                      )}
                                    </TableCell>
                                    <TableCell className="text-sm text-dark-5">
                                      {identity.telephone || "—"}
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                          </TableBody>
                        </Table>
                      </div>
                    </section>
                  </div>
                )}

                {activeTab === "profile" && (
                  <section className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <UserCircleIcon className="h-10 w-10" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-dark dark:text-white">
                          {profile.sexe === "M" ? "Mr." : "Mme"} {profile.nom || "Utilisateur"}
                        </h3>
                        <p className="text-sm font-medium text-dark-5">
                          {profile.grade || "Aucun grade"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        value={profile.nom}
                        onChange={(e) => setProfile((prev) => ({ ...prev, nom: e.target.value }))}
                        placeholder="Nom complet"
                        className="rounded-xl border border-stroke bg-gray-2 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        value={profile.email}
                        onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="Email"
                        className="rounded-xl border border-stroke bg-gray-2 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        type="date"
                        value={profile.date_naissance}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, date_naissance: e.target.value }))
                        }
                        className="rounded-xl border border-stroke bg-gray-2 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        value={profile.telephone}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, telephone: e.target.value }))
                        }
                        placeholder="Téléphone"
                        className="rounded-xl border border-stroke bg-gray-2 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        value={profile.nationalite}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, nationalite: e.target.value }))
                        }
                        placeholder="Nationalité"
                        className="rounded-xl border border-stroke bg-gray-2 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <select
                        value={profile.sexe}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, sexe: e.target.value as "M" | "F" }))
                        }
                        className="rounded-xl border border-stroke bg-gray-2 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      >
                        <option value="M">Masculin</option>
                        <option value="F">Féminin</option>
                      </select>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={handleSaveProfile}
                        disabled={savingProfile}
                        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {savingProfile ? "Sauvegarde..." : "Mettre à jour mes informations"}
                      </button>
                      <p className="text-xs text-dark-5">
                        Les modifications sont immédiatement synchronisées avec la session.
                      </p>
                    </div>
                  </section>
                )}

                {activeTab === "committee" && canManageMembers && (
                  <section className="space-y-4 rounded-2xl border border-stroke p-4 dark:border-dark-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-dark dark:text-white">
                        Comité de Gestion
                      </h3>
                      <span className="text-xs font-semibold uppercase text-primary">
                        Privilege DG requis
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <input
                        value={memberForm.matricule}
                        onChange={(e) =>
                          setMemberForm((prev) => ({ ...prev, matricule: e.target.value }))
                        }
                        placeholder="Matricule"
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        value={memberForm.grade}
                        onChange={(e) =>
                          setMemberForm((prev) => ({ ...prev, grade: e.target.value }))
                        }
                        placeholder="Grade"
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        value={memberForm.nom}
                        onChange={(e) =>
                          setMemberForm((prev) => ({ ...prev, nom: e.target.value }))
                        }
                        placeholder="Nom"
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        value={memberForm.email}
                        onChange={(e) =>
                          setMemberForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="Email"
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <input
                        type="date"
                        value={memberForm.date_naissance}
                        onChange={(e) =>
                          setMemberForm((prev) => ({
                            ...prev,
                            date_naissance: e.target.value,
                          }))
                        }
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <select
                        value={memberForm.sexe}
                        onChange={(e) =>
                          setMemberForm((prev) => ({
                            ...prev,
                            sexe: e.target.value as "M" | "F",
                          }))
                        }
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      >
                        <option value="M">M</option>
                        <option value="F">F</option>
                      </select>
                      <input
                        value={memberForm.telephone}
                        onChange={(e) =>
                          setMemberForm((prev) => ({ ...prev, telephone: e.target.value }))
                        }
                        placeholder="Téléphone"
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      />
                      <select
                        value={memberForm.privilege}
                        onChange={(e) =>
                          setMemberForm((prev) => ({ ...prev, privilege: e.target.value }))
                        }
                        className="rounded-xl border border-stroke bg-gray-2 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                      >
                        <option value="AB">AB</option>
                        <option value="ACAD">ACAD</option>
                        <option value="DG">DG</option>
                      </select>
                    </div>

                    <button
                      onClick={handleAddMember}
                      disabled={savingMember}
                      className="rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {savingMember ? "Ajout..." : "Ajouter un membre"}
                    </button>

                    <div className="rounded-xl border border-stroke dark:border-dark-3">
                      {loadingMembers ? (
                        <p className="p-3 text-sm text-dark-5">Chargement des membres...</p>
                      ) : (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Nom</TableHead>
                              <TableHead>Email</TableHead>
                              <TableHead>Matricule</TableHead>
                              <TableHead></TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {members.length === 0 && (
                              <TableRow>
                                <TableCell colSpan={4} className="text-center text-sm text-dark-5">
                                  Aucun membre pour le moment.
                                </TableCell>
                              </TableRow>
                            )}
                            {members.map((member) => (
                              <TableRow key={member._id}>
                                <TableCell className="font-semibold text-dark dark:text-white">
                                  {member?.identity?.nom || member?.matricule}
                                </TableCell>
                                <TableCell className="text-sm text-dark-5">
                                  {member?.identity?.email || "—"}
                                </TableCell>
                                <TableCell className="text-sm text-dark-5">
                                  {member?.matricule || "—"}
                                </TableCell>
                                <TableCell className="text-right">
                                  <button
                                    onClick={() => handleDeleteMember(member._id)}
                                    className="rounded-lg bg-red-100 p-2 text-red-600 hover:bg-red-200 dark:bg-red-500/20 dark:text-red-300"
                                  >
                                    <TrashIcon className="h-4 w-4" />
                                  </button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </div>
                  </section>
                )}

                {message && (
                  <div className="rounded-xl border border-stroke bg-gray-2 px-4 py-3 text-sm font-medium text-dark dark:border-dark-3 dark:bg-dark dark:text-white">
                    {message}
                  </div>
                )}
              </div>

              <div className="border-t border-stroke p-8 dark:border-dark-3">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-red-500/20 py-4 font-bold text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                >
                  <ArrowRightOnRectangleIcon className="h-6 w-6" />
                  Déconnexion de la session
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
