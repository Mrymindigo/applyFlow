"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type {
  InterviewExperience,
  NewInterviewExperience,
} from "@/types/interviews";
import {
  getInterviewExperiences,
  getInterviewExperiencesServerSnapshot,
  setInterviewExperiences,
  subscribeInterviewExperiences,
} from "@/storage/interviewExperiencesStore";
import { newId } from "@/utils/id";

const subscribeNoop = () => () => {};

export function useInterviewExperiences() {
  const experiences = useSyncExternalStore(
    subscribeInterviewExperiences,
    getInterviewExperiences,
    getInterviewExperiencesServerSnapshot
  );

  const isLoaded = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const addExperience = useCallback((data: NewInterviewExperience) => {
    const now = new Date().toISOString();

    const experience: InterviewExperience = {
      ...data,
      id: newId(),
      createdAt: now,
      updatedAt: now,
    };

    setInterviewExperiences([experience, ...getInterviewExperiences()]);
  }, []);

  const updateExperience = useCallback(
    (id: string, data: NewInterviewExperience) => {
      const now = new Date().toISOString();

      setInterviewExperiences(
        getInterviewExperiences().map((item) =>
          item.id === id ? { ...item, ...data, updatedAt: now } : item
        )
      );
    },
    []
  );

  const deleteExperience = useCallback((id: string) => {
    setInterviewExperiences(
      getInterviewExperiences().filter((item) => item.id !== id)
    );
  }, []);

  return useMemo(
    () => ({
      experiences,
      isLoaded,
      addExperience,
      updateExperience,
      deleteExperience,
    }),
    [experiences, isLoaded, addExperience, updateExperience, deleteExperience]
  );
}
