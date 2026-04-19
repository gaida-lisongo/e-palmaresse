"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { useEffect, useMemo, useState } from "react";
import { CycleModel } from "@/lib/Models/CycleModel";

export default function FormFiliere({ onSave, onBack }: CardProps) {
  const model = useMemo(() => new CycleModel(), []);

  const [cycles, setCycles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    designation: "",
    description: "",
    cycle: "",
  });

  /** =========================
   * FETCH CYCLES
   ========================== */
  useEffect(() => {
    const fetchCycles = async () => {
      setLoading(true);
      try {
        const res = await model.fetchCycle();
        setCycles(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCycles();
  }, [model]);

  /** =========================
   * SUBMIT
   ========================== */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.designation || !formData.cycle) return;

    onSave?.(formData);
    onBack?.();
  };

  return (
    <div className="font-satoshi animate-in fade-in zoom-in duration-300">
      <form
        onSubmit={handleSubmit}
        className="grid gap-5 rounded-[10px] border border-stroke bg-white p-7 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-stroke pb-4 dark:border-dark-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-stroke transition-all hover:bg-gray-2 dark:border-dark-3 dark:hover:bg-dark-2"
            >
              ←
            </button>

            <div>
              <h2 className="text-xl font-bold text-dark dark:text-white">
                Nouvelle Filière
              </h2>
              <p className="text-xs text-dark-5 dark:text-dark-6">
                Associer une filière à un cycle académique
              </p>
            </div>
          </div>
        </div>

        {/* DESIGNATION */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Désignation <span className="text-red-500">*</span>
          </label>

          <input
            autoFocus
            type="text"
            placeholder="Ex: Informatique, Génie Civil..."
            value={formData.designation}
            onChange={(e) =>
              setFormData({ ...formData, designation: e.target.value })
            }
            className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white"
          />
        </div>

        {/* SELECT CYCLE */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Cycle <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <select
              value={formData.cycle}
              onChange={(e) =>
                setFormData({ ...formData, cycle: e.target.value })
              }
              className="w-full appearance-none rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white"
            >
              <option value="">Sélectionner un cycle</option>

              {cycles.map((cycle) => (
                <option key={cycle._id} value={cycle._id}>
                  {cycle.designation}
                </option>
              ))}
            </select>

            {/* ICON */}
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-5">
              ▼
            </span>
          </div>

          {loading && (
            <p className="text-xs text-dark-5">Chargement des cycles...</p>
          )}
        </div>

        {/* DESCRIPTION */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Description
          </label>

          <textarea
            rows={3}
            placeholder="Description optionnelle..."
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white"
          />
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 rounded-lg border border-stroke py-3 font-bold text-dark transition hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2"
          >
            Annuler
          </button>

          <button
            type="submit"
            className="flex-1 rounded-lg bg-primary py-3 font-bold text-white shadow-md transition hover:bg-opacity-90 active:scale-95"
          >
            Enregistrer la filière
          </button>
        </div>
      </form>
    </div>
  );
}
