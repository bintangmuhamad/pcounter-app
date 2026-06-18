import React from 'react';
import { useApp } from '../context/AppContext';
import { useMatchup } from '../hooks/useMatchup';
import { TYPE_COLORS } from './TypeIcon';
import { Sword, ShieldAlert, ShieldCheck, HelpCircle } from 'lucide-react';

const MatchupBoard = () => {
  const { selectedEnemyTypes, myRoster } = useApp();
  const { superEffective, threats, resisted } = useMatchup(selectedEnemyTypes);

  // Tampilan awal ketika belum ada tipe musuh yang dipilih (Pokédex retro screen)
  if (selectedEnemyTypes.length === 0) {
    return (
      <div className="w-full bg-white border-4 border-gray-950 rounded-3xl p-6 flex flex-col items-center justify-center gap-4 shadow-[4px_4px_0px_0px_rgba(3,7,18,1)] text-center animate-fadeIn">
        <div className="h-14 w-14 rounded-full bg-blue-400 border-4 border-gray-950 flex items-center justify-center text-gray-950 shadow-[2px_2px_0px_0px_rgba(3,7,18,1)]">
          <HelpCircle size={28} className="stroke-[3]" />
        </div>
        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-gray-950">
            Awaiting Target Scan
          </h3>
          <p className="text-xs text-gray-600 max-w-xs mt-1.5 leading-relaxed font-bold">
            Select enemy element types below to calculate effective counters and type weaknesses.
          </p>
        </div>
      </div>
    );
  }

  // Helper untuk merender list badge tipe di dalam kolom
  const renderTypeList = (list, emptyMessage, badgeTextColorClass) => {
    if (list.length === 0) {
      return (
        <span className="text-[10px] font-black text-gray-400 italic block py-2.5 text-center">
          {emptyMessage}
        </span>
      );
    }

    return (
      <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto pr-1">
        {list.map(({ type, multiplier }) => {
          const colors = TYPE_COLORS[type] || TYPE_COLORS.Normal;
          const isInRoster = myRoster.some((item) => item.type === type);

          const formatMultiplier = (val) => {
            if (val === 0) return '0x';
            if (val === 0.25) return '¼x';
            if (val === 0.5) return '½x';
            return `${val}x`;
          };

          return (
            <div
              key={type}
              className={`
                flex items-center justify-between p-1.5 pl-2 rounded-xl border-2 border-gray-950 text-white font-extrabold select-none hover:scale-[1.03] transition-all duration-100
                ${colors.bg} ${colors.text} shadow-[2px_2px_0px_0px_rgba(3,7,18,1)]
                ${isInRoster 
                  ? 'ring-4 ring-yellow-400 scale-[1.05] shadow-[0_0_12px_rgba(250,204,21,0.7)]' 
                  : ''
                }
              `}
              title={isInRoster ? `${type} (In your Roster)` : type}
            >
              <div className="flex items-center gap-1.5">
                {/* Indikator titik emas menyala jika elemen ini ada di roster kita */}
                {isInRoster && (
                  <span className="w-2 h-2 rounded-full bg-yellow-400 border border-gray-950 shadow-[0_0_4px_rgba(250,204,21,1)] animate-pulse" />
                )}
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">
                  {type}
                </span>
              </div>
              
              {/* Lencana Pengali Damage (Solid White dengan Border Hitam) */}
              <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-black bg-white text-gray-950 border border-gray-950 ${badgeTextColorClass}`}>
                {formatMultiplier(multiplier)}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full bg-white border-4 border-gray-950 rounded-3xl p-4 shadow-[4px_4px_0px_0px_rgba(3,7,18,1)] flex flex-col gap-4 animate-slideDown">
      <div className="flex items-center justify-between border-b-2 border-gray-950 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-950">
          Matchup Matrix
        </h3>
        
        {/* Ringkasan Elemen Musuh */}
        <div className="flex gap-1.5">
          {selectedEnemyTypes.map((type) => {
            const colors = TYPE_COLORS[type] || TYPE_COLORS.Normal;
            return (
              <span
                key={type}
                className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest border-2 border-gray-950 ${colors.bg} text-white shadow-[1px_1px_0px_0px_rgba(3,7,18,1)]`}
              >
                {type}
              </span>
            );
          })}
        </div>
      </div>

      {/* Grid 3 Kolom Pokédex */}
      <div className="grid grid-cols-3 gap-2">
        
        {/* Kolom 1: Super Effective (Serang dengan) */}
        <div className="flex flex-col gap-2 p-2 rounded-2xl bg-emerald-50 border-2 border-gray-950 shadow-[2px_2px_0px_0px_rgba(3,7,18,1)]">
          <div className="flex items-center gap-1 text-emerald-800">
            <Sword size={11} className="stroke-[3]" />
            <h4 className="text-[9px] font-black uppercase tracking-wider">
              WEAK TO
            </h4>
          </div>
          <p className="text-[7px] font-bold text-emerald-700/80 -mt-1 leading-none uppercase tracking-tight">
            Attack (2x+)
          </p>
          <div className="mt-1">
            {renderTypeList(superEffective, 'None', 'text-emerald-600')}
          </div>
        </div>

        {/* Kolom 2: Threats (Hati-hati) */}
        <div className="flex flex-col gap-2 p-2 rounded-2xl bg-red-50 border-2 border-gray-950 shadow-[2px_2px_0px_0px_rgba(3,7,18,1)]">
          <div className="flex items-center gap-1 text-red-800">
            <ShieldAlert size={11} className="stroke-[3]" />
            <h4 className="text-[9px] font-black uppercase tracking-wider">
              THREATS
            </h4>
          </div>
          <p className="text-[7px] font-bold text-red-700/80 -mt-1 leading-none uppercase tracking-tight">
            Vulnerable
          </p>
          <div className="mt-1">
            {renderTypeList(threats, 'None', 'text-red-600')}
          </div>
        </div>

        {/* Kolom 3: Resisted/Immune (Aman) */}
        <div className="flex flex-col gap-2 p-2 rounded-2xl bg-blue-50 border-2 border-gray-950 shadow-[2px_2px_0px_0px_rgba(3,7,18,1)]">
          <div className="flex items-center gap-1 text-blue-800">
            <ShieldCheck size={11} className="stroke-[3]" />
            <h4 className="text-[9px] font-black uppercase tracking-wider">
              RESISTS
            </h4>
          </div>
          <p className="text-[7px] font-bold text-blue-700/80 -mt-1 leading-none uppercase tracking-tight">
            Defend (½x-)
          </p>
          <div className="mt-1">
            {renderTypeList(resisted, 'None', 'text-blue-600')}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MatchupBoard;
