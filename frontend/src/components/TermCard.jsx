import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility function for merging Tailwind classes
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const TermCard = ({
    id,
    title,
    turkish,
    english,
    category,
    description,
    isLearned = false,
    onToggleLearned,
}) => {
    const [learned, setLearned] = useState(isLearned);

    const handleToggleLearned = () => {
        const newState = !learned;
        setLearned(newState);
        if (onToggleLearned) {
            onToggleLearned(id, newState);
        }
    };

    return (
        <div className="group relative bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-slate-200 dark:border-slate-700">
            {/* Kategori Badge - Absolute Position (Sağ Üst) */}
            <div className="absolute top-0 right-2 z-10">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wide bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    {category}
                </span>
            </div>

            {/* İçerik Bölümü - Compact Padding */}
            <div className="p-5 flex flex-col h-full">
                {/* Başlık - Tam Genişlik */}
                <div className="mb-3 pr-28 pt-1">
                    <h3 className="text-lg font-bold leading-tight text-slate-900 dark:text-white">
                        {title}
                    </h3>
                </div>

                {/* Dil Alanı - TR ve EN Alt Alta (Compact) */}
                <div className="mt-2 space-y-2 mb-4">
                    {/* Türkçe Satırı */}
                    {turkish && (
                        <div className="flex items-baseline gap-2">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{turkish}</span>
                        </div>
                    )}

                    {/* EN Satırı */}
                    {english && (
                        <div className="flex items-baseline gap-2">
                            <span className="text-[10px] font-bold text-slate-400 w-5 shrink-0">EN</span>
                            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{english}</span>
                        </div>
                    )}
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent mb-4" />

                {/* Açıklama */}
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-5 min-h-[2.5rem]">
                    {description}
                </p>

                {/* Footer - Butonlar */}
                <div className="flex items-center justify-center mt-auto">
                    {/* Öğrendim Butonu - Ortalanmış */}
                    <button
                        onClick={handleToggleLearned}
                        className={cn(
                            "inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg",
                            "font-medium text-sm transition-all duration-200",
                            "focus:outline-none focus:ring-2 focus:ring-offset-2",
                            learned
                                ? "bg-emerald-100 text-emerald-700 border border-emerald-200 hover:bg-emerald-200 focus:ring-emerald-400"
                                : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 focus:ring-indigo-400 dark:bg-indigo-950 dark:text-indigo-400 dark:hover:bg-indigo-900"
                        )}
                    >
                        {learned && <Check className="w-4 h-4" />}
                        <span>{learned ? 'Öğrenildi' : 'Öğrendim'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TermCard;
