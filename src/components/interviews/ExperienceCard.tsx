"use client";

import { FiEdit2, FiTrash2 } from "react-icons/fi";
import type { InterviewExperience } from "@/types/interviews";
import { useI18n } from "@/context/LocaleContext";
import { EXPERIENCE_COLOR_STYLES } from "@/components/interviews/experienceColors";

export default function ExperienceCard({
  item,
  onEdit,
  onDelete,
}: {
  item: InterviewExperience;
  onEdit: (item: InterviewExperience) => void;
  onDelete: (id: string) => void;
}) {
  const { dict } = useI18n();
  const t = dict.interviews;

  return (
    <article
      className={`flex min-h-64 flex-col rounded-2xl border p-5 shadow-[0_8px_30px_rgba(139,92,246,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${EXPERIENCE_COLOR_STYLES[item.color].card}`}
    >
      <div className="mb-4 min-w-0">
        <h2 className="wrap-break-word text-base font-bold text-slate-800">
          {item.company}
        </h2>
        <p className="mt-1 wrap-break-word text-sm font-medium text-slate-600">
          {item.position}
        </p>
      </div>

      <p className="min-h-0 flex-1 whitespace-pre-wrap wrap-break-word text-sm leading-7 text-slate-700">
        {item.experience}
      </p>

      <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-900/5 pt-3">
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-white/60 hover:text-primary"
        >
          <FiEdit2 size={14} />
          {dict.common.edit}
        </button>
        <button
          type="button"
          onClick={() => onDelete(item.id)}
          aria-label={`${dict.common.delete}: ${item.company}`}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-white/60 hover:text-red-600"
        >
          <FiTrash2 size={14} />
          {dict.common.delete}
        </button>
      </div>
    </article>
  );
}
