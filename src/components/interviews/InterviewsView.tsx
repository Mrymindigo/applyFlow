"use client";

import { useState } from "react";
import { FiPlus, FiMessageSquare } from "react-icons/fi";
import { useI18n } from "@/context/LocaleContext";
import { useInterviewExperiences } from "@/hooks/useInterviewExperiences";
import type {
  InterviewExperience,
  NewInterviewExperience,
} from "@/types/interviews";
import ExperienceCard from "@/components/interviews/ExperienceCard";
import ExperienceModal from "@/components/interviews/ExperienceModal";

export default function InterviewsView() {
  const { dict } = useI18n();
  const t = dict.interviews;

  const {
    experiences,
    isLoaded,
    addExperience,
    updateExperience,
    deleteExperience,
  } = useInterviewExperiences();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExperience, setEditingExperience] =
    useState<InterviewExperience | null>(null);

  function openAddModal() {
    setEditingExperience(null);
    setIsModalOpen(true);
  }

  function openEditModal(item: InterviewExperience) {
    setEditingExperience(item);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingExperience(null);
  }

  function handleSubmit(data: NewInterviewExperience) {
    if (editingExperience) {
      updateExperience(editingExperience.id, data);
    } else {
      addExperience(data);
    }
    closeModal();
  }

  function handleDelete(id: string) {
    if (window.confirm(t.deleteConfirm)) {
      deleteExperience(id);
    }
  }

  if (!isLoaded) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
      </div>
    );
  }

  return (
    <section className="px-4 pb-8 pt-2 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{t.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
            {t.subtitle}
          </p>
        </div>

        {experiences.length > 0 && (
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-light shadow-sm transition hover:bg-primary-hover"
          >
            <FiPlus size={17} />
            {t.addButton}
          </button>
        )}
      </div>

      {experiences.length === 0 ? (
        <button
          type="button"
          onClick={openAddModal}
          className="group flex min-h-90 w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-primary/20 bg-primary-light px-6 py-12 text-center transition hover:border-primary/50 hover:bg-primary/[0.02]"
        >
          <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-light text-primary transition group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-light">
            <FiPlus size={30} />
          </span>
          <span className="text-lg font-bold text-text-primary">
            {t.emptyTitle}
          </span>
          <span className="mt-2 max-w-sm text-sm leading-6 text-text-secondary">
            {t.emptyText}
          </span>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <FiMessageSquare size={16} />
            {t.addButton}
          </span>
        </button>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {experiences.map((item) => (
            <ExperienceCard
              key={item.id}
              item={item}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <ExperienceModal
          key={editingExperience?.id ?? "new-experience"}
          initial={editingExperience ?? undefined}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
}
