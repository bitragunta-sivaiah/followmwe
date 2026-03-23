"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, Check, Pill } from "lucide-react";
import { format } from "date-fns";
import { useAppStore } from "@/store/useAppStore";
import type { Medicine } from "@/types";

const MEDICINE_COLORS = ["#60a5fa","#f472b6","#4ade80","#fbbf24","#a78bfa","#fb923c","#38d7b9"];
const MEDICINE_EMOJIS = ["💊","🩺","💉","🌡️","🧴","🫁","❤️","🧠","👁️","🦷"];

const FREQ_LABELS = {
  daily:       "Once daily",
  twice_daily: "Twice daily",
  weekly:      "Weekly",
  as_needed:   "As needed",
};

export default function MedicineView() {
  const {
    medicines, medicineLogs, addMedicine, deleteMedicine,
    logMedicine, isMedicineModalOpen, openMedicineModal, closeMedicineModal,
    getTodayMedicineLogs,
  } = useAppStore();

  const today = format(new Date(), "yyyy-MM-dd");
  const now = format(new Date(), "HH:mm");
  const todayLogs = getTodayMedicineLogs();

  const [form, setForm] = useState({
    name: "", dose: "", frequency: "daily" as Medicine["frequency"],
    times: ["08:00"], color: MEDICINE_COLORS[0], emoji: MEDICINE_EMOJIS[0],
    notes: "",
  });

  const handleAdd = () => {
    if (!form.name.trim()) return;
    addMedicine({
      name: form.name.trim(), dose: form.dose.trim(),
      frequency: form.frequency, times: form.times,
      color: form.color, emoji: form.emoji,
      notes: form.notes, startDate: today, active: true,
    });
    setForm({ name: "", dose: "", frequency: "daily", times: ["08:00"], color: MEDICINE_COLORS[0], emoji: MEDICINE_EMOJIS[0], notes: "" });
    closeMedicineModal();
  };

  const isTaken = (medId: string) =>
    todayLogs.some((l) => l.medicineId === medId && l.taken);

  return (
    <>
      {/* Medicine list section — embedded in profile or standalone */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
            <Pill size={12} /> MEDICINE TRACKER
          </h2>
          <button onClick={openMedicineModal} className="btn-accent flex items-center gap-1 px-3 py-1.5 text-xs">
            <Plus size={12} /> Add
          </button>
        </div>

        {medicines.length === 0 ? (
          <div
            className="py-8 flex flex-col items-center gap-2 rounded-2xl"
            style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}
          >
            <span className="text-3xl">💊</span>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>No medicines added yet</p>
          </div>
        ) : (
          medicines.filter((m) => m.active).map((med) => {
            const taken = isTaken(med.id);
            return (
              <motion.div
                key={med.id}
                layout
                className="flex items-center gap-3 p-3 rounded-2xl"
                style={{
                  background: taken ? `${med.color}12` : "var(--surface-raised)",
                  border: `1px solid ${taken ? med.color + "40" : "var(--border)"}`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${med.color}20` }}
                >
                  {med.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{med.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {med.dose} · {FREQ_LABELS[med.frequency]}
                    {med.times.length > 0 && ` · ${med.times.join(", ")}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => logMedicine(med.id, today, now, !taken)}
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                    style={{
                      background: taken ? med.color : "var(--surface-sunken)",
                      border: `1px solid ${taken ? med.color : "var(--border)"}`,
                      color: taken ? "#000" : "var(--text-muted)",
                    }}
                  >
                    <Check size={16} />
                  </button>
                  <button
                    onClick={() => deleteMedicine(med.id)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-red-500/10"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Add medicine modal */}
      <AnimatePresence>
        {isMedicineModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
              style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
              onClick={closeMedicineModal}
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl pb-safe overflow-y-auto"
              style={{ background: "var(--surface-raised)", border: "1px solid var(--border)", maxHeight: "88vh" }}
            >
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 rounded-full" style={{ background: "var(--border-strong)" }} />
              </div>
              <div className="px-5 pb-8 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl" style={{ color: "var(--text-primary)" }}>Add Medicine</h2>
                  <button onClick={closeMedicineModal} className="p-2 rounded-xl" style={{ color: "var(--text-muted)" }}>
                    <X size={20} />
                  </button>
                </div>

                {/* Emoji + color pickers */}
                <div>
                  <label className="text-xs font-medium mb-2 block" style={{ color: "var(--text-muted)" }}>EMOJI</label>
                  <div className="flex flex-wrap gap-2">
                    {MEDICINE_EMOJIS.map((e) => (
                      <button
                        key={e}
                        onClick={() => setForm((f) => ({ ...f, emoji: e }))}
                        className="w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all"
                        style={{
                          background: form.emoji === e ? "var(--accent)" : "var(--surface-sunken)",
                          border: `1px solid ${form.emoji === e ? "var(--accent)" : "var(--border)"}`,
                        }}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium mb-2 block" style={{ color: "var(--text-muted)" }}>COLOUR</label>
                  <div className="flex gap-2">
                    {MEDICINE_COLORS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setForm((f) => ({ ...f, color: c }))}
                        className="w-8 h-8 rounded-full border-2 transition-all"
                        style={{
                          background: c,
                          borderColor: form.color === c ? "#fff" : "transparent",
                          transform: form.color === c ? "scale(1.2)" : "scale(1)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>NAME</label>
                  <input
                    className="input w-full"
                    placeholder="e.g. Vitamin D, Metformin…"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>DOSE</label>
                  <input
                    className="input w-full"
                    placeholder="e.g. 500mg, 1 tablet…"
                    value={form.dose}
                    onChange={(e) => setForm((f) => ({ ...f, dose: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>FREQUENCY</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.entries(FREQ_LABELS) as [Medicine["frequency"], string][]).map(([k, v]) => (
                      <button
                        key={k}
                        onClick={() => setForm((f) => ({ ...f, frequency: k }))}
                        className="py-2 rounded-xl text-xs font-medium transition-all"
                        style={{
                          background: form.frequency === k ? "var(--accent)" : "var(--surface-sunken)",
                          color: form.frequency === k ? "#000" : "var(--text-secondary)",
                          border: `1px solid ${form.frequency === k ? "var(--accent)" : "var(--border)"}`,
                        }}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>REMINDER TIME</label>
                  <input
                    type="time"
                    className="input"
                    value={form.times[0]}
                    onChange={(e) => setForm((f) => ({ ...f, times: [e.target.value] }))}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium mb-1 block" style={{ color: "var(--text-muted)" }}>NOTES (optional)</label>
                  <textarea
                    className="input resize-none w-full"
                    rows={2}
                    placeholder="Take with food, special instructions…"
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  />
                </div>

                <button
                  className="btn-accent w-full py-3 text-sm font-semibold"
                  onClick={handleAdd}
                  disabled={!form.name.trim()}
                  style={{ opacity: form.name.trim() ? 1 : 0.4 }}
                >
                  Add Medicine
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
