"use client";

import { useEffect, type ReactNode } from "react";
import { IoClose } from "react-icons/io5";

interface ModalProps {
    title: string;
    onClose: () => void;
    children: ReactNode;
}

/**
 * Generic modal shell: backdrop, title bar, close button, Escape key.
 * It knows nothing about applications — content is passed as children.
 */
export default function Modal({ title, onClose, children }: ModalProps) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={title}
        >
            <div
                className="w-full max-w-md rounded-3xl bg-background p-6 shadow-[0_8px_30px_rgba(139,92,246,0.18)]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-text-primary">{title}</h3>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="rounded-full p-1 text-text-secondary hover:bg-black/5"
                    >
                        <IoClose size={22} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}
