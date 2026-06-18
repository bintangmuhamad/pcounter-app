import React from 'react';
import { useApp } from '../context/AppContext';
import TypeIcon from './TypeIcon';
import { Trash2 } from 'lucide-react';

const POKEMON_TYPES = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
  'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'
];

const TypeSelector = () => {
  const { selectedEnemyTypes, toggleEnemyType, clearEnemyTypes } = useApp();

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-white border-t-4 border-gray-950 p-4 pb-6 shadow-[0_-8px_20px_rgba(3,7,18,0.25)] rounded-t-3xl flex flex-col gap-3.5">
      {/* Header Selector dengan Clear Button */}
      <div className="flex items-center justify-between border-b-2 border-gray-950/80 pb-2">
        <div className="flex flex-col">
          <h2 className="text-[10px] font-extrabold tracking-widest text-gray-800 uppercase leading-none">
            Enemy Pokémon Type
          </h2>
          <div className="flex gap-2 items-center min-h-[1.25rem] mt-1">
            {selectedEnemyTypes.length === 0 ? (
              <span className="text-[10px] text-gray-500 font-bold">Select up to 2 types...</span>
            ) : (
              <div className="flex gap-1">
                {selectedEnemyTypes.map((type) => (
                  <span 
                    key={type} 
                    className="px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wider bg-gray-950 text-white border border-gray-950"
                  >
                    {type}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Clear Button (Pikachu Yellow 3D) */}
        {selectedEnemyTypes.length > 0 && (
          <button
            onClick={clearEnemyTypes}
            type="button"
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 border-2 border-gray-950 border-b-4 border-b-yellow-600 text-gray-950 text-[10px] font-black transition-all active:translate-y-[2px] active:border-b-2 active:shadow-none"
            title="Clear Selection"
          >
            <Trash2 size={12} className="stroke-[3]" />
            CLEAR
          </button>
        )}
      </div>

      {/* Grid 18 Tipe Pokémon */}
      <div className="grid grid-cols-3 gap-2.5 max-h-[25vh] overflow-y-auto pr-1">
        {POKEMON_TYPES.map((type) => {
          const index = selectedEnemyTypes.indexOf(type);
          const isSelected = index !== -1;
          const selectionIndex = isSelected ? index + 1 : null;

          // Tombol lain redup jika maksimal 2 tipe musuh telah dipilih
          const isMaxSelected = selectedEnemyTypes.length >= 2;
          const isDimmed = isMaxSelected && !isSelected;

          return (
            <TypeIcon
              key={type}
              type={type}
              isSelected={isSelected}
              selectionIndex={selectionIndex}
              onClick={toggleEnemyType}
              isDimmed={isDimmed}
              size="md"
            />
          );
        })}
      </div>
    </div>
  );
};

export default TypeSelector;
