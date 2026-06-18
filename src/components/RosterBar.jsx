import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TYPE_COLORS } from './TypeIcon';
import { Plus, X, Trash2, Shield } from 'lucide-react';

const POKEMON_TYPES = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
  'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'
];

const RosterBar = () => {
  const { myRoster, addToRoster, removeFromRoster, clearRoster } = useApp();
  const [showPicker, setShowPicker] = useState(false);

  // Selalu tampilkan 6 slot roster
  const slots = Array.from({ length: 6 }, (_, index) => {
    return myRoster[index] || null;
  });

  const handleSelectType = (type) => {
    addToRoster(type);
    if (myRoster.length >= 5) {
      setShowPicker(false);
    }
  };

  return (
    <div className="w-full bg-white border-4 border-gray-950 rounded-3xl p-4 shadow-[4px_4px_0px_0px_rgba(3,7,18,1)] flex flex-col gap-3 relative animate-fadeIn">
      {/* Header Roster */}
      <div className="flex items-center justify-between border-b-2 border-gray-950 pb-2">
        <div className="flex items-center gap-1.5 text-gray-900">
          <Shield size={14} className="stroke-[3] text-blue-500" />
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-950">
            My Roster Elements
          </h3>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black bg-gray-100 px-2 py-0.5 rounded-md text-gray-950 border-2 border-gray-950">
            {myRoster.length}/6
          </span>
          {myRoster.length > 0 && (
            <button
              onClick={clearRoster}
              type="button"
              className="p-1 rounded-lg bg-red-100 hover:bg-red-200 border-2 border-gray-950 text-red-600 transition-all active:scale-90"
              title="Reset Roster"
            >
              <Trash2 size={12} className="stroke-[3]" />
            </button>
          )}
        </div>
      </div>

      {/* Grid 6 Slot Roster */}
      <div className="grid grid-cols-6 gap-2">
        {slots.map((slot, idx) => {
          if (slot) {
            // Slot terisi (Neobrutalis Tipe Game)
            const colors = TYPE_COLORS[slot.type] || TYPE_COLORS.Normal;
            return (
              <button
                key={slot.id}
                onClick={() => removeFromRoster(slot.id)}
                className={`
                  relative flex flex-col items-center justify-center aspect-square rounded-xl border-2 border-gray-950 select-none transition-all active:translate-y-[2px] active:shadow-none hover:brightness-105 group
                  ${colors.bg} ${colors.text} shadow-[2px_2px_0px_0px_rgba(3,7,18,1)]
                `}
                title={`Click to remove ${slot.type}`}
              >
                {/* Singkatan tipe */}
                <span className="text-[9px] font-black uppercase tracking-tighter">
                  {slot.type.slice(0, 3)}
                </span>
                
                {/* Hover overlay hapus */}
                <span className="absolute inset-0 flex items-center justify-center bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <X size={12} className="stroke-[4]" />
                </span>
              </button>
            );
          } else {
            // Slot kosong
            return (
              <button
                key={`empty-${idx}`}
                onClick={() => setShowPicker(true)}
                className="flex items-center justify-center aspect-square rounded-xl border-2 border-dashed border-gray-400 bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all active:scale-95 shadow-inner"
                title="Add element to roster"
              >
                <Plus size={16} className="stroke-[3]" />
              </button>
            );
          }
        })}
      </div>

      {/* Floating Bottom Modal Picker (Tema Pokédex Putih-Hitam Tebal) */}
      {showPicker && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-4 bg-gray-950/80 backdrop-blur-sm animate-fadeIn">
          {/* Overlay tutup */}
          <div className="absolute inset-0" onClick={() => setShowPicker(false)} />
          
          {/* Panel Picker */}
          <div className="relative w-full max-w-sm bg-white border-4 border-gray-950 rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(3,7,18,1)] flex flex-col gap-4 animate-slideUp z-10 max-h-[70vh]">
            <div className="flex items-center justify-between border-b-2 border-gray-950 pb-2">
              <h3 className="text-sm font-black uppercase tracking-wider text-gray-950">
                Select Team Element
              </h3>
              <button
                onClick={() => setShowPicker(false)}
                className="p-1 rounded-lg bg-gray-100 hover:bg-gray-200 border-2 border-gray-950 text-gray-800 transition-all active:scale-90"
              >
                <X size={16} className="stroke-[3]" />
              </button>
            </div>

            {/* Grid 18 Tipe Pokémon */}
            <div className="grid grid-cols-3 gap-2.5 overflow-y-auto pr-1">
              {POKEMON_TYPES.map((type) => {
                const colors = TYPE_COLORS[type] || TYPE_COLORS.Normal;
                const isRosterFull = myRoster.length >= 6;

                return (
                  <button
                    key={type}
                    disabled={isRosterFull}
                    onClick={() => handleSelectType(type)}
                    className={`
                      py-2.5 px-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all select-none border-2 border-gray-950 shadow-[2px_2px_0px_0px_rgba(3,7,18,1)] active:translate-y-[1px] active:shadow-none text-center
                      ${colors.bg} text-white hover:brightness-105 disabled:opacity-45 disabled:cursor-not-allowed
                    `}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RosterBar;
