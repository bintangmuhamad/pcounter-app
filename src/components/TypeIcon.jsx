import React from 'react';

export const TYPE_COLORS = {
  Normal: { bg: 'bg-zinc-400', text: 'text-white' },
  Fire: { bg: 'bg-red-500', text: 'text-white' },
  Water: { bg: 'bg-blue-500', text: 'text-white' },
  Electric: { bg: 'bg-yellow-400', text: 'text-gray-900 font-black' },
  Grass: { bg: 'bg-green-500', text: 'text-white' },
  Ice: { bg: 'bg-cyan-300', text: 'text-gray-900 font-black' },
  Fighting: { bg: 'bg-red-700', text: 'text-white' },
  Poison: { bg: 'bg-purple-500', text: 'text-white' },
  Ground: { bg: 'bg-amber-600', text: 'text-white' },
  Flying: { bg: 'bg-indigo-300', text: 'text-white' },
  Psychic: { bg: 'bg-pink-500', text: 'text-white' },
  Bug: { bg: 'bg-lime-500', text: 'text-white' },
  Rock: { bg: 'bg-stone-500', text: 'text-white' },
  Ghost: { bg: 'bg-purple-700', text: 'text-white' },
  Dragon: { bg: 'bg-indigo-600', text: 'text-white' },
  Dark: { bg: 'bg-gray-800', text: 'text-white' },
  Steel: { bg: 'bg-slate-400', text: 'text-white' },
  Fairy: { bg: 'bg-pink-300', text: 'text-gray-950 font-black' },
};

const TypeIcon = ({
  type,
  isSelected = false,
  onClick,
  selectionIndex = null,
  size = 'md',
  isDimmed = false,
}) => {
  const colorScheme = TYPE_COLORS[type] || TYPE_COLORS.Normal;

  const sizeClasses = {
    sm: 'h-10 px-2 text-xs font-black rounded-lg border-2',
    md: 'h-12 px-3 text-[10px] font-black rounded-xl border-2',
    lg: 'h-14 px-5 text-xs font-black rounded-2xl border-4',
  }[size];

  return (
    <button
      onClick={() => onClick && onClick(type)}
      type="button"
      disabled={isDimmed}
      className={`
        relative w-full flex items-center justify-center gap-1.5 transition-all duration-150 select-none border-gray-950
        ${sizeClasses}
        ${colorScheme.bg} ${colorScheme.text}
        
        /* State & Efek Interaktif (Nintendo Game Vibe) */
        ${isSelected 
          ? 'translate-y-[4px] border-b-[2px] border-black/35 ring-4 ring-gray-950 shadow-none brightness-[1.05]'
          : isDimmed
            ? 'opacity-40 grayscale-[40%] scale-95 pointer-events-none'
            : 'border-b-[6px] border-b-black/30 shadow-[2px_2px_0px_0px_rgba(3,7,18,0.15)] hover:scale-105 hover:brightness-110 active:translate-y-[3px] active:border-b-[3px] active:shadow-none'
        }
      `}
    >
      {/* Indicator Titik Menyala */}
      {isSelected && (
        <span className="absolute left-2.5 w-1.5 h-1.5 rounded-full bg-current" />
      )}

      {/* Nama Tipe */}
      <span className="uppercase tracking-widest leading-none">{type}</span>

      {/* Badge Urutan Seleksi (Kuning Pikachu 3D) */}
      {isSelected && selectionIndex !== null && (
        <span className="absolute -top-1.5 -right-1.5 flex h-5.5 w-5.5 items-center justify-center rounded-full bg-yellow-400 text-gray-950 text-[9px] font-black shadow-md border-2 border-gray-950 animate-scaleIn">
          {selectionIndex}
        </span>
      )}
    </button>
  );
};

export default TypeIcon;
