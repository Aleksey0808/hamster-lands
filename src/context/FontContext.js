import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, TitanOne_400Regular, TitanOne_700Bold, TitanOne_900Bold } from '@expo-google-fonts/titan-one';  

const FontContext = createContext();

export const FontProvider = ({ children }) => {
  const [fontsLoaded] = useFonts({
    TitanOne_400Regular,
    // TitanOne_700Bold,
    // TitanOne_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'TitanOne_400Regular', 
        medium: 'TitanOne_700Bold', 
        bold: 'TitanOne_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
