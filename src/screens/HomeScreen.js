import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHamster } from '../context/HamsterContext';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { coins, addCoins, hamster, updateHamster } = useHamster();
  const fonts = useFont();
  
  return (
      <ImageBackground
        source={require('../../assets/bgHome.png')}
        style={styles.backgroundImg}
      >
      <View style={styles.header}>
        <View style={styles.logo}>
          <Image source={hamster.logo} />
          <Text style={[styles.name, {fontFamily: fonts.regular }]}>Hello, {hamster.name}</Text>
        </View>
         <TouchableOpacity onPress={() =>  {
            navigation.navigate('Settings');
            }
          }>
            <Image source={require('../../assets/header/settings.png')} />
        </TouchableOpacity>
      </View>
    <ScrollView style={{flex: 1, }}>
      <SafeAreaView style={styles.container}>
          <Image style={styles.logo} source={require('../../assets/home/board.png')} />
          <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.buttonMenu} onPress={() =>  {
          navigation.navigate('Explore');
          }
        }>
          <Image source={require('../../assets/home/explore.png')} />
        </TouchableOpacity>
         <TouchableOpacity style={styles.buttonMenu} onPress={() =>  {
          navigation.navigate('Quiz');
          }
        }>
          <Image source={require('../../assets/home/test.png')} />
        </TouchableOpacity>
          <TouchableOpacity style={styles.buttonMenu} onPress={() =>  {
          navigation.navigate('Map');
          }
        }>
          <Image source={require('../../assets/home/map.png')} />
        </TouchableOpacity>
        </View>
      </SafeAreaView>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  logo: {
    alignItems: 'center',
    gap: 20,
    flexDirection: 'row',
  },
  name: {
    fontSize: 22,
    color: '#fff'
  },
  buttonWrapper: {
    alignItems: 'center', 
    gap: 20,
  }
});

export default HomeScreen;