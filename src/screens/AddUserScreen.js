import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  TextInput,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import humsterLogo from '../data/humsterLogo';
import { useHamster } from '../context/HamsterContext';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const AddUserScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins, addCoins, hamster, updateHamster } = useHamster();
  const [selectedHumster, setSelectedHumster] = useState(hamster.logo || null);
  const [name, setName] = useState(hamster.name || '');

  const handleSelectHamster = (item) => {
    setSelectedHumster(item.id);
  };

  const handleSave = () => {
    if (!selectedHumster || !name) return;

    updateHamster({
      name,
      logo: humsterLogo.find((item) => item.id === selectedHumster)?.image,
    });
    navigation.navigate('Home');
  };

  return (
    <ImageBackground
      source={require('../../assets/bgHome.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
          
          <View  style={styles.board}>
          <Image style={styles.boardImage} source={require('../../assets/addUser/board.png')} /> 
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>
            Let's get acquainted
          </Text>

          <Text style={[styles.hamsterName, { fontFamily: fonts.regular }]}>
            Let’s select photo
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.humsterScroll}
          >
            {humsterLogo.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.addButton,
                  selectedHumster === item.id && styles.selectedButton,
                ]}
                onPress={() => handleSelectHamster(item)}
              >
                <Image source={item.image} style={styles.humsterImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.inputContainer}>
            <Text style={[styles.nameInput, { fontFamily: fonts.regular }]}>
              Name
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Name"
              placeholderTextColor="#fff"
              value={name}
              onChangeText={setName}
            />
          </View>
          </View>
          <TouchableOpacity style={styles.nextButton} onPress={handleSave}>
            <Image source={require('../../assets/addUser/start.png')} />
          </TouchableOpacity>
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
    padding: 20,
    alignItems: 'center',
    // justifyContent: 'center'
  },
  board: {
    width: width * 0.9,
    marginTop: 100,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  boardImage: {
    position: 'absolute'
  },
  humsterScroll: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  hamsterName: {
    fontSize: 16,
    color: '#A25133',
    marginBottom: 5,
    textAlign: 'left'
  },
  addButton: {
    width: 50,
    height: 50,
    marginHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedButton: {
    borderWidth: 3,
    borderColor: '#C70991',
    borderRadius: 50,
  },
  humsterImage: {
    width: 49,
    height: 40,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    color: '#A25133',
    // marginTop: 100,
    marginBottom: 10,
  },
  inputContainer: {
    width: '80%',
    marginTop: 15,
  },
  nameInput: {
    fontSize: 16,
    color: '#A25133',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#A35134',
    borderRadius: 20,
    padding: 10,
    color: '#fff',
    fontSize: 16,
    width: '100%',
    height: 60
  },
  nextButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
  },
  hamster: {
    position: 'absolute', 
    left: 0,
    bottom: 0,
  },
});

export default AddUserScreen;
