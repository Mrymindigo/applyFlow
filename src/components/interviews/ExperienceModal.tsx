"use client";

import { useState, type FormEvent } from "react";
import { FiCheck } from "react-icons/fi";
import Modal from "@/shared/Modal";
import { useI18n } from "@/context/LocaleContext";
import {
  EXPERIENCE_COLORS,
  type ExperienceColor,
  type InterviewExperience,
  type NewInterviewExperience,
} from "@/types/interviews";
import { EXPERIENCE_COLOR_STYLES } from "@/components/interviews/experienceColors";

const inputClass =
  "w-full rounded-xl border border-border px-3 py-2.5 text-sm text-text-primary outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function ExperienceModal({
  initial,
  onClose,
  onSubmit,
}: {
  initial?: InterviewExperience;
  onClose: () => void;
  onSubmit: (data: NewInterviewExperience) => void;
}) {
  const { dict } = useI18n();
  const t = dict.interviews;

  const [company, setCompany] = useState(initial?.company ?? "");
  const [position, setPosition] = useState(initial?.position ?? "");
  const [experience, setExperience] = useState(initial?.experience ?? "");
  const [color, setColor] = useState<ExperienceColor>(
    initial?.color ?? "indigo"
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSubmit({
      company: company.trim(),
      position: position.trim(),
      experience: experience.trim(),
      color,
    });
  }

  return (
    <Modal
      title={initial ? t.editTitle : t.addTitle}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 pb-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-text-secondary">
            {t.company}
          </span>
          <input
            autoFocus
            required
            maxLength={80}
            className={inputClass}
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder={t.companyPlaceholder}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-text-secondary">
            {t.position}
          </span>
          <input
            required
            maxLength={100}
            className={inputClass}
            value={position}
            onChange={(event) => setPosition(event.target.value)}
            placeholder={t.positionPlaceholder}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-text-secondary">
            {t.experience}
          </span>
          <textarea
            required
            rows={6}
            maxLength={5000}
            className={`${inputClass} min-h-36 resize-y`}
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
            placeholder={t.experiencePlaceholder}
          />
          <span className="mt-1 block text-end text-[11px] text-text-muted">
            {experience.length}/5000
          </span>
        </label>

        <fieldset>
          <legend className="mb-2 text-xs font-medium text-text-secondary">
            {t.chooseColor}
          </legend>
          <div className="flex flex-wrap gap-3">
            {EXPERIENCE_COLORS.map((item) => {
              const styles = EXPERIENCE_COLOR_STYLES[item];
              const selected = color === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setColor(item)}
                  aria-label={t.colors[item]}
                  aria-pressed={selected}
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${styles.swatch} transition ${
                    selected ? `ring-2 ${styles.ring} ring-offset-2` : "hover:scale-110"
                  }`}
                >
                  {selected && <FiCheck className="text-slate-700" size={16} />}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-2 text-sm font-medium text-text-secondary transition hover:bg-black/5"
          >
            {dict.common.cancel}
          </button>
          <button
            type="submit"
            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-light transition hover:bg-primary-hover"
          >
            {t.saveButton}
          </button>
        </div>
      </form>
    </Modal>
  );
}
