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
  TextInput,
  Linking
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHamster } from '../context/HamsterContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const SettingsScreen = ({ navigation }) => {
  const fonts = useFont();
  const { coins, updateHamster, hamster } = useHamster();
  const [name, setName] = useState(hamster.name || '');

  const handlePolicy = () => {
    Linking.openURL('https://mbcxinvest.digital/hamsterlands-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://mbcxinvest.digital/hamsterlands-terms');
  };

  const handleSave = () => {
    if (!name) return;

    updateHamster({
      name,
    });
    navigation.navigate('Home');
  };

    return (
    <ImageBackground
        source={require('../../assets/win/winBg.png')}
        style={styles.backgroundImg}
        >
          <Header navigation={navigation} title={'Settings'} />
        <SafeAreaView style={styles.container}>
          <View  style={styles.board}>
          <Image style={styles.boardImage} source={require('../../assets/settings/board.png')} /> 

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
          <View style={styles.wrapperLink}>
            <TouchableOpacity
            onPress={() => {
              handlePolicy()
            }}
          >
              <Text style={[styles.link, { fontFamily: fonts.regular }]}>Privacy Policy</Text>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => {
                  handleTerms()
                }}
              >
              <Text style={[styles.link, { fontFamily: fonts.regular }]}>Terms of Use</Text>
            </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Image source={require('../../assets/settings/save.png')} />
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
  board: {
    width: width * 0.9,
    marginTop: 200,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  boardImage: {
    position: 'absolute'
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
    height: 40
  },
  saveButton: {
    marginTop: 'auto',
    marginBottom: 60,
  },
  wrapperLink: {
    width: '80%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 10,
    gap: 20,
  },
  link: {
    fontSize: 16,
    color: '#A25133',
  }
});

export default SettingsScreen;
