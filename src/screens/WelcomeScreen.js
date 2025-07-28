import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHamster } from '../context/HamsterContext';
import { useFont } from '../context/FontContext';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins, addCoins, hamster } = useHamster();

  return (
      <ImageBackground
        source={require('../../assets/bgHome.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <Text style={[styles.title, {fontFamily: fonts.regular }]}>Welcome to Hamster World!</Text>
          <Text style={[styles.text, {fontFamily: fonts.regular }]}>
            Explore  unique habitats where real hamster species live — from deserts to snowy forests. 
            Tap each region on the map to meet a new hamster, learn fun facts, and see them in their natural environment. {'\n\n'} 
            Then, take a short quiz to test your knowledge and earn rewards!
            Can you guess which hamster has a tail for balance or runs 10 km a night? 
          </Text>
          <Text style={[styles.textRight, {fontFamily: fonts.regular }]}>
            Discover, learn, and have fun in a colorful  world designed just for curious minds.
            Let’s begin your journey — choose a habitat and explore!
          </Text>
        </View>
        <View style={styles.wrapperButton}>
          <TouchableOpacity style={styles.nextButton} onPress={() =>  {
            if (hamster.name === '') {
              navigation.navigate('AddUser');
            } else {
              navigation.navigate('Home');
            }
          }
        }>
            <Image source={require('../../assets/welcome/next.png')} />
          </TouchableOpacity>
        </View>
          <Image style={styles.hamster} source={require('../../assets/welcome/hamster.png')} />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 30,
  },
  wrapper: {
    // marginTop: 40,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
  textRight: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'right',
    marginLeft: 40,
    marginTop: 20,
  },
  wrapperButton: {
    width: '100%',
    alignItems: 'flex-end'
  },
  nextButton: {
    marginTop: 20,
  },
  hamster: {
    position: 'absolute', 
    left: 0,
    bottom: 0,
  },
});

export default WelcomeScreen;