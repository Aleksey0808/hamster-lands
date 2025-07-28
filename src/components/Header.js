import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ title, navigation, quiz }) => {
  const fonts = useFont();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() =>  {
        {quiz ?
         navigation.navigate('Home')
          :
          navigation.goBack()
        }
            
          }
        }>
          <Image source={require('../../assets/header/back.png')} />
      </TouchableOpacity>
       <Text style={[styles.title, {fontFamily: fonts.regular }]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 999,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    color: '#fff',
  },
});

export default Header;
