import type { AvatarId } from "@/types/profile";
import { useId, type ReactNode } from "react";

/**
 * The eight built-in avatars, drawn as flat SVG illustrations (no image files, no network).
 * They deliberately mix hair, headwear, skin tones and colours, so people of any gender
 * can pick the one that feels like them. All are drawn on a 64x64 canvas.
 */
const ART: Record<AvatarId, ReactNode> = {
    // long hair
    a1: (
        <>
            <circle cx="32" cy="32" r="32" fill="#E9DDFB"/><path d="M20 28 C19 10 45 10 44 28 L47 52 C47 56 40 57 38.5 53 L25.5 53 C24 57 17 56 17 52 Z" fill="#3B2A2A"/><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#2E8F8B"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#F2C9A8"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#F2C9A8"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#F2C9A8"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#F2C9A8"/><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#2B2B3A" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><path d="M21.3 27.5 C20.5 15 43.5 15 42.7 27.5 C41 22 35 19.8 30 21 C26 22 23 24.5 21.3 27.5Z" fill="#3B2A2A"/>
        </>
    ),
    // short hair, glasses
    a2: (
        <>
            <circle cx="32" cy="32" r="32" fill="#D6F2E4"/><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#F28C38"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#E6B48F"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#E6B48F"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#E6B48F"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#E6B48F"/><g fill="none" stroke="#2B2B3A" strokeWidth="1.2"><circle cx="27.6" cy="29.5" r="3.7"/><circle cx="36.4" cy="29.5" r="3.7"/><path d="M31.3 29.2 H32.7"/></g><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#2B2B3A" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><path d="M21.3 27 C20 13.5 44 13.5 42.7 27 C41 21 35 19.5 31 20 C27 20.5 23 21.5 21.3 27Z" fill="#1F1F2E"/>
        </>
    ),
    // short hair, beard
    a3: (
        <>
            <circle cx="32" cy="32" r="32" fill="#FBF0C9"/><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#2F4A82"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#D9A27E"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#D9A27E"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#D9A27E"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#D9A27E"/><path d="M21.6 30.5 C21.8 41.5 27 45 32 45 C37 45 42.2 41.5 42.4 30.5 C40.5 36 37.5 36.8 32 36.8 C26.5 36.8 23.5 36 21.6 30.5Z" fill="#33231B"/><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#F3D9C8" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><path d="M21.3 26.5 C20 13 44 13 42.7 26.5 C41 20.5 36 19 32 19.3 C27 19.5 23 20.5 21.3 26.5Z" fill="#33231B"/>
        </>
    ),
    // curly hair
    a4: (
        <>
            <circle cx="32" cy="32" r="32" fill="#FFE0D1"/><g fill="#2A1A14"><circle cx="21.5" cy="23" r="6"/><circle cx="27.5" cy="17" r="6.5"/><circle cx="35" cy="16.5" r="6.5"/><circle cx="42" cy="22" r="6"/><circle cx="20" cy="30" r="5"/><circle cx="44" cy="30" r="5"/></g><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#E5588E"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#8D5A3C"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#8D5A3C"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#8D5A3C"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#8D5A3C"/><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#2B2B3A" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><g fill="#2A1A14"><circle cx="26.5" cy="20.5" r="4.2"/><circle cx="32.5" cy="19.5" r="4.4"/><circle cx="38.5" cy="21" r="4"/></g>
        </>
    ),
    // hair bun
    a5: (
        <>
            <circle cx="32" cy="32" r="32" fill="#D8E8FF"/><circle cx="32" cy="11.5" r="6.2" fill="#B5651D"/><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#4F46E5"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#F6D3B8"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#F6D3B8"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#F6D3B8"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#F6D3B8"/><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#2B2B3A" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><path d="M21.2 27.5 C19.8 14 44.2 14 42.8 27.5 C41 21.5 36 19.5 32 19.5 C28 19.5 23 21.5 21.2 27.5Z" fill="#B5651D"/>
        </>
    ),
    // beanie
    a6: (
        <>
            <circle cx="32" cy="32" r="32" fill="#FFDDE4"/><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#3F8F4F"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#E9B995"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#E9B995"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#E9B995"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#E9B995"/><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#2B2B3A" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><path d="M20.5 25 C19.8 8.5 44.2 8.5 43.5 25 Z" fill="#E0524D"/><rect x="19.4" y="22" width="25.2" height="6" rx="3" fill="#F4A6A2"/><circle cx="32" cy="9" r="2.8" fill="#F4A6A2"/>
        </>
    ),
    // head wrap
    a7: (
        <>
            <circle cx="32" cy="32" r="32" fill="#FFF1D6"/><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#C9A23A"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#D6A07D"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><path d="M32 12 C19.5 12 17 25 18 35 C19 45 13 50 10 58 L54 58 C51 50 45 45 46 35 C47 25 44.5 12 32 12Z" fill="#7B3F8C"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#D6A07D"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#D6A07D"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#D6A07D"/><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#2B2B3A" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><path d="M20.8 29 C19.5 14 44.5 14 43.2 29 C41.5 23 37 20.8 32 20.8 C27 20.8 22.5 23 20.8 29Z" fill="#7B3F8C"/><path d="M22.3 28 C24 23.5 28 21.8 32 21.8 C36 21.8 40 23.5 41.7 28" stroke="#fff" strokeOpacity=".25" strokeWidth="1" fill="none"/>
        </>
    ),
    // cap
    a8: (
        <>
            <circle cx="32" cy="32" r="32" fill="#CFEFFF"/><path d="M6 64 C6 50 17 45 32 45 C47 45 58 50 58 64 Z" fill="#E0524D"/><rect x="27.5" y="37" width="9" height="11" rx="3" fill="#C79869"/><path d="M27.5 43 Q32 47.5 36.5 43 V40 H27.5Z" fill="#000" opacity=".08"/><ellipse cx="21.6" cy="30" rx="1.8" ry="2.6" fill="#C79869"/><ellipse cx="42.4" cy="30" rx="1.8" ry="2.6" fill="#C79869"/><ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#C79869"/><circle cx="27.6" cy="29.5" r="1.3" fill="#2B2B3A"/><circle cx="36.4" cy="29.5" r="1.3" fill="#2B2B3A"/><path d="M28.6 34.6 Q32 37.6 35.4 34.6" stroke="#2B2B3A" strokeWidth="1.4" fill="none" strokeLinecap="round"/><circle cx="25" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><circle cx="39" cy="33" r="2" fill="#FF7A7A" opacity=".22"/><path d="M21.3 28 C21 23.5 22 21.5 23.5 20.5 L40.5 20.5 C42 21.5 43 23.5 42.7 28 C41 24.5 23 24.5 21.3 28Z" fill="#1F1F2E"/><path d="M20.4 22.5 C19.6 8.5 44.4 8.5 43.6 22.5 Z" fill="#2A7FD4"/><ellipse cx="32" cy="23" rx="13.5" ry="2.7" fill="#1E5FA3"/>
        </>
    ),
};

interface AvatarProps {
    id: AvatarId;
    /** Width and height in px. */
    size?: number;
    className?: string;
}

/** Decorative: put the accessible name on the button or link around it. */
export default function Avatar({ id, size = 40, className }: AvatarProps) {
    // Each instance needs its own clip-path id, because many avatars can be on one page.
    const clipId = `avatar-clip-${useId().replace(/\W/g, "")}`;

    return (
        <svg
            viewBox="0 0 64 64"
            width={size}
            height={size}
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <clipPath id={clipId}>
                    <circle cx="32" cy="32" r="32" />
                </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>{ART[id]}</g>
        </svg>
    );
}
