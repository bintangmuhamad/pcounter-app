import React from 'react';
import { useApp } from './context/AppContext';
import TypeSelector from './components/TypeSelector';
import MatchupBoard from './components/MatchupBoard';
import RosterBar from './components/RosterBar';
import { TYPE_COLORS } from './components/TypeIcon';
import { ShieldAlert, RotateCcw } from 'lucide-react';

function App() {
  const { selectedEnemyTypes, clearEnemyTypes } = useApp();

  return (
    <div className="w-full h-full min-h-screen sm:min-h-0 sm:h-[92vh] bg-[#EE1515] sm:border-8 border-gray-950 sm:rounded-[3rem] flex flex-col justify-between shadow-none sm:shadow-[8px_8px_0px_0px_rgba(3,7,18,1)] overflow-hidden relative text-gray-950 selection:bg-yellow-400 selection:text-gray-950">
      
      {/* Header Utama (Pokédex Classic Header Vibe) */}
      <header className="bg-[#DE1515] border-b-4 border-gray-950 py-3.5 px-5 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          {/* Pokédex Big Blue Lens */}
          <div className="h-10 w-10 rounded-full bg-cyan-400 border-4 border-white flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.8)] border-gray-950 relative">
            <div className="absolute top-1 left-1 w-2.5 h-2.5 rounded-full bg-white opacity-70" />
          </div>
          
          {/* Pokédex Small Lights */}
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 border border-gray-950" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-gray-950 animate-pulse" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 border border-gray-950" />
          </div>
          
          <div className="ml-2">
            <h1 className="text-sm font-black tracking-wider leading-none text-white uppercase drop-shadow-[1px_1px_0px_rgba(3,7,18,1)]">
              PCOUNTER
            </h1>
            <span className="text-[9px] font-bold text-yellow-300 tracking-widest uppercase block mt-0.5">
              BATTLE SCANNER
            </span>
          </div>
        </div>

        {/* Status Badge Pokédex */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-950 text-[9px] font-black text-white border-2 border-gray-950 shadow-[1px_1px_0px_0px_rgba(255,255,255,0.2)]">
          MOD-1.0
        </div>
      </header>

      {/* Area Utama (Scrollable Content dengan pb-80) */}
      <main className="flex-1 w-full px-4 py-4 flex flex-col gap-4 overflow-y-auto pb-80">
        
        {/* Section 1: Enemy Type Display */}
        <section className="w-full bg-white border-4 border-gray-950 rounded-3xl p-4 shadow-[4px_4px_0px_0px_rgba(3,7,18,1)] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-gray-900">
              <ShieldAlert size={15} className="stroke-[3] text-red-500" />
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-950">Target Enemy Elements</h3>
            </div>
            
            {/* Tombol Reset Musuh (Pikachu Yellow 3D) */}
            {selectedEnemyTypes.length > 0 && (
              <button
                onClick={clearEnemyTypes}
                type="button"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-yellow-400 hover:bg-yellow-300 border-2 border-gray-950 border-b-4 border-b-yellow-600 text-gray-950 text-[9px] font-black transition-all active:translate-y-[2px] active:border-b-2 active:shadow-none"
              >
                <RotateCcw size={10} className="stroke-[3]" />
                RESET
              </button>
            )}
          </div>
          
          <div className="flex gap-3 mt-1 min-h-[68px]">
            {selectedEnemyTypes.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl py-3.5 px-4 bg-gray-50">
                <p className="text-xs text-gray-500 text-center font-bold">
                  Tap elements below to scan matchup
                </p>
              </div>
            ) : (
              selectedEnemyTypes.map((type) => {
                const colors = TYPE_COLORS[type] || TYPE_COLORS.Normal;
                return (
                  <div
                    key={type}
                    className={`flex-1 flex flex-col justify-between p-3 rounded-2xl border-2 border-gray-950 shadow-[2px_2px_0px_0px_rgba(3,7,18,1)] transition-all ${colors.bg} ${colors.text} animate-scaleIn`}
                  >
                    <span className="text-[8px] font-black tracking-widest uppercase opacity-75">
                      Type
                    </span>
                    <span className="text-lg font-black uppercase tracking-wider mt-1">
                      {type}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Section 2: Matchup Matrix Board */}
        <MatchupBoard />

        {/* Section 3: Roster Pemain */}
        <RosterBar />

      </main>

      {/* Selector Tipe di Bagian Bawah Layar */}
      <TypeSelector />
    </div>
  );
}

export default App;



