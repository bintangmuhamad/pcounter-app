import { useMemo } from 'react';
import typeChart from '../data/typeChart.json';

const POKEMON_TYPES = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
  'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'
];

export const useMatchup = (selectedEnemyTypes) => {
  return useMemo(() => {
    if (!selectedEnemyTypes || selectedEnemyTypes.length === 0) {
      return {
        superEffective: [],
        threats: [],
        resisted: [],
      };
    }

    const t1 = selectedEnemyTypes[0];
    const t2 = selectedEnemyTypes[1] || null;

    // Mendapatkan multiplier serangan dari attacking type ke defending type
    const getOffensiveMultiplier = (attacking, defending) => {
      if (!typeChart[attacking] || typeChart[attacking][defending] === undefined) {
        return 1.0;
      }
      return typeChart[attacking][defending];
    };

    // 1. Super Effective (Serang dengan): Tipe serangan kita yang memberikan damage >= 2x ke musuh
    const superEffective = [];
    POKEMON_TYPES.forEach((attacking) => {
      let mult = getOffensiveMultiplier(attacking, t1);
      if (t2) {
        mult *= getOffensiveMultiplier(attacking, t2);
      }
      if (mult >= 2.0) {
        superEffective.push({ type: attacking, multiplier: mult });
      }
    });
    // Urutkan berdasarkan multiplier terbesar (4x kemudian 2x)
    superEffective.sort((a, b) => b.multiplier - a.multiplier);

    // 2. Threats (Hati-hati) & 3. Resisted/Immune (Aman)
    // Menganalisis tipe pertahanan kita terhadap serangan musuh (menggunakan tipe musuh sebagai tipe serangan)
    const threats = [];
    const resisted = [];

    POKEMON_TYPES.forEach((defending) => {
      const mult1 = getOffensiveMultiplier(t1, defending);
      const mult2 = t2 ? getOffensiveMultiplier(t2, defending) : 0;

      const isWeakToT1 = mult1 >= 2.0;
      const isWeakToT2 = t2 ? mult2 >= 2.0 : false;

      if (isWeakToT1 || isWeakToT2) {
        // Jika rentan terhadap salah satu tipe serangan musuh
        const maxMult = Math.max(mult1, mult2);
        threats.push({ type: defending, multiplier: maxMult });
      } else {
        // Aman jika meresistensi setidaknya satu tipe serangan musuh dan tidak rentan terhadap tipe serangan musuh lainnya
        const resistsT1 = mult1 <= 0.5;
        const resistsT2 = t2 ? mult2 <= 0.5 : false;

        if (resistsT1 || resistsT2) {
          const minMult = t2 ? Math.min(mult1, mult2) : mult1;
          resisted.push({ type: defending, multiplier: minMult });
        }
      }
    });

    // Urutkan ancaman dari multiplier terbesar
    threats.sort((a, b) => b.multiplier - a.multiplier);
    // Urutkan pertahanan aman dari multiplier terkecil (0x -> 0.25x -> 0.5x)
    resisted.sort((a, b) => a.multiplier - b.multiplier);

    return {
      superEffective,
      threats,
      resisted,
    };
  }, [selectedEnemyTypes]);
};
export default useMatchup;
