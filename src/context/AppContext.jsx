import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // selectedEnemyTypes: array of strings (max 2 types)
  const [selectedEnemyTypes, setSelectedEnemyTypes] = useState([]);
  
  // myRoster: array of Pokémon element objects (max 6 elements)
  const [myRoster, setMyRoster] = useState(() => {
    const saved = localStorage.getItem('pcounter_roster');
    return saved ? JSON.parse(saved) : [];
  });

  // Sinkronisasi myRoster ke localStorage secara otomatis
  useEffect(() => {
    localStorage.setItem('pcounter_roster', JSON.stringify(myRoster));
  }, [myRoster]);

  // Logika toggle tipe musuh (queue system sederhana: FIFO jika > 2)
  const toggleEnemyType = (type) => {
    setSelectedEnemyTypes((prev) => {
      // Jika tipe sudah terpilih, hapus (deselect)
      if (prev.includes(type)) {
        return prev.filter((t) => t !== type);
      }
      
      // Jika belum terpilih, masukkan ke dalam array
      if (prev.length < 2) {
        return [...prev, type];
      } else {
        // Queue system: keluarkan elemen pertama (paling lama), masukkan yang baru di akhir
        return [prev[1], type];
      }
    });
  };

  const clearEnemyTypes = () => {
    setSelectedEnemyTypes([]);
  };

  // Menambahkan elemen Pokémon ke roster (maksimal 6)
  const addToRoster = (type) => {
    setMyRoster((prev) => {
      // Pastikan roster belum penuh
      if (prev.length >= 6) return prev;
      
      // Membuat objek elemen roster dengan ID unik agar bisa memiliki tipe duplikat
      const newElement = {
        id: Math.random().toString(36).substring(2, 9) + Date.now().toString(36),
        type,
      };

      return [...prev, newElement];
    });
  };

  // Menghapus elemen Pokémon dari roster berdasarkan ID unik
  const removeFromRoster = (elementId) => {
    setMyRoster((prev) => prev.filter((item) => item.id !== elementId));
  };

  const clearRoster = () => {
    setMyRoster([]);
  };

  return (
    <AppContext.Provider
      value={{
        selectedEnemyTypes,
        setSelectedEnemyTypes,
        toggleEnemyType,
        clearEnemyTypes,
        myRoster,
        setMyRoster,
        addToRoster,
        removeFromRoster,
        clearRoster,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

