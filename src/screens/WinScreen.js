import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground,
  Animated, 
  Easing,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHamster } from '../context/HamsterContext';

const { width } = Dimensions.get('window');

const WinScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins, addCoins } = useHamster();
  const jumpAnimation = useState(new Animated.Value(0))[0];

  useEffect(() => {
    const jump = Animated.loop(
      Animated.sequence([
        Animated.timing(jumpAnimation, {
          toValue: -20, 
          duration: 300,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(jumpAnimation, {
          toValue: 0,
          duration: 300,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    jump.start();
    return () => jump.stop(); 
  }, [jumpAnimation]);

    return (
    <ImageBackground
        source={require('../../assets/win/winBg.png')}
        style={styles.backgroundImg}
        >
        <SafeAreaView style={styles.container}>
         <Text style={[styles.winText, {fontFamily: fonts.regular }]}>Win</Text>
         <Text style={[styles.text, {fontFamily: fonts.regular }]}>You’ve Earned</Text>
          <View style={styles.energy}>
            <Text style={[styles.coins, {fontFamily: fonts.regular }]}>10</Text>
            <Image source={require('../../assets/quiz/energy.png')} />
          </View>
          <View>
            <Image style={styles.energyBig} source={require('../../assets/win/energyBig.png')} />
            <Animated.Image
              style={[styles.hamster, { transform: [{ translateY: jumpAnimation }] }]}
              source={require('../../assets/win/hamster.png')}
            />
            <Image source={require('../../assets/win/wheel.png')} />
          </View>
            <TouchableOpacity style={styles.okButton} onPress={() => navigation.navigate('Quiz')}>
              <Image source={require('../../assets/win/ok.png')} />
            </TouchableOpacity>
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
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  winText: {
    marginTop: 80,
    marginBottom: 20,
    fontSize: 48,
    color: '#fff',
  },
  text: {
    marginBottom: 20,
    fontSize: 24,
    color: '#fff',
  },
  energy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 60,
  },
  coins: {
    fontSize: 24,
    color: '#fff',
  },
  okButton: {
    marginTop: 'auto',
    marginBottom: 40,
  },
  energyBig: {
    position: 'absolute',
    top: -60,
    right: 60,
    zIndex: 999,
  },
  hamster: {
    position: 'absolute',
    zIndex: 999,
    bottom: 80,
    left: 80,
  }
});

export default WinScreen;
