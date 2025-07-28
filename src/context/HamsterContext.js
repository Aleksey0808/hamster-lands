import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HamsterContext = createContext();

export const HamsterProvider = ({ children }) => {
  const [hamster, setHamster] = useState({
    name: '',
    logo: null,
  });
  const [hamsters, setHamsters] = useState([]);
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [savedHamster, savedHamsters] = await Promise.all([
          AsyncStorage.getItem('hamster'),
          AsyncStorage.getItem('hamsters'),
          AsyncStorage.getItem('coins'),
        ]);
        if (savedHamster !== null) {
          const parsedHamster = JSON.parse(savedHamster);
          setHamster({ name: parsedHamster.name || '', logo: parsedHamster.logo || null });
        }
        if (savedHamsters !== null) {
          const parsedHamsters = JSON.parse(savedHamsters);
          setHamsters(
            parsedHamsters.map((h) => ({ name: h.name || '', logo: h.logo || null, id: h.id }))
          );
        }
        if (savedCoins !== null) setCoins(parseInt(savedCoins) || 0);
      } catch (e) {
        console.log('Error loading hamster data from AsyncStorage:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await Promise.all([
          AsyncStorage.setItem('hamster', JSON.stringify(hamster)),
          AsyncStorage.setItem('hamsters', JSON.stringify(hamsters)),
          AsyncStorage.setItem('coins', JSON.stringify(coins)),
        ]);
      } catch (e) {
        console.log('Error saving hamster data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [hamster, hamsters, coins]);

  const updateHamster = (newData) => {
    setHamster((prev) => ({ ...prev, ...newData }));
  };

  const addHamster = (newHamster) => {
    setHamsters((prev) => [...prev, { ...newHamster, id: Date.now().toString() }]);
  };

  const updateArrayHamster = (id, newData) => {
    setHamsters((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...newData } : h))
    );
  };

  const removeHamster = (id) => {
    setHamsters((prev) => prev.filter((h) => h.id !== id));
  };

  const addCoins = (coin) => {
    setCoins(prev => prev + coin)
  };

  return (
    <HamsterContext.Provider
      value={{ 
        hamster, 
        hamsters, 
        updateHamster, 
        addHamster, 
        updateArrayHamster, 
        removeHamster,
        addCoins,
        coins
       }}
    >
      {children}
    </HamsterContext.Provider>
  );
};

export const useHamster = () => useContext(HamsterContext);