import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground
} from 'react-native';
import { useFont } from '../context/FontContext';
import { 
    hamsterQuiz, 
    hamsterQuiz2, 
    hamsterQuiz3, 
    hamsterQuiz4,
    hamsterQuiz5
} from '../data/quizQuestions'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHamster } from '../context/HamsterContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const QuizScreen = ({ navigation }) => {
  const { coins, addCoins } = useHamster();
    const fonts = useFont();

      const quizzes = [
        { id: '1', name: 'Quiz 1', logo: require('../../assets/quiz/image1.png'), data: hamsterQuiz, coins: 0, }, 
        { id: '2', name: 'Quiz 2', logo: require('../../assets/quiz/image2.png'), data: hamsterQuiz2, coins: 20, },
        { id: '3', name: 'Quiz 3', logo: require('../../assets/quiz/image3.png'), data: hamsterQuiz3, coins: 50, },
        { id: '4', name: 'Quiz 4', logo: require('../../assets/quiz/image4.png'), data: hamsterQuiz4, coins: 80, },
        { id: '5', name: 'Quiz 5', logo: require('../../assets/quiz/image5.png'), data: hamsterQuiz5, coins: 100, },
      ];

  const renderCategory = ({ item }) => {
    const isLocked = coins < item.coins;
    return (
      <TouchableOpacity
        style={[styles.quizButton, isLocked && styles.lockedButton]}
        onPress={
          isLocked
            ? null
            : () => navigation.navigate('Game', { quizData: item.data, quizId: item.id })
        }
        disabled={isLocked}
      >
        <ImageBackground
          source={isLocked ? require('../../assets/quiz/lock.png') : item.logo}
          style={styles.quizBg}
        >
          {isLocked ? 
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
            <Text style={[styles.quizText, {fontFamily: fonts.regular }]}>{item.coins}</Text>
            <Image source={require('../../assets/quiz/energy.png')} />
          </View>
            :
            <Text style={[styles.quizText, {fontFamily: fonts.regular }]}>{item.name}</Text>
          }
          
        </ImageBackground>
      </TouchableOpacity>
    );
  };

    return (
    <ImageBackground
        source={require('../../assets/quiz/quizBg.png')}
        style={styles.backgroundImg}
        >
        <Header quiz={true} navigation={navigation} title={'Test'} />
        <SafeAreaView style={styles.container}>
          <View style={styles.earn}>
            <Text style={[styles.title, {fontFamily: fonts.regular }]}>You earn</Text>
            <View style={styles.energy}>
              <Text style={[styles.title, {fontFamily: fonts.regular }]}>{coins}</Text>
              <Image source={require('../../assets/quiz/energy.png')} />
            </View>
          </View>
            <FlatList
                data={quizzes}
                keyExtractor={(item) => item.id}
                renderItem={renderCategory}
                contentContainerStyle={styles.quizList}
            />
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
        paddingHorizontal: 20,
    },
    quizList: {
        marginTop: 20,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
      },
      quizButton: {
        alignItems: 'center',
        justifyContent: 'center',
        // padding: 15,
        borderRadius: 20,
        borderWidth: 4,
        borderColor: '#591D86',  
        marginBottom: 10, 
        height: 100,
        width: 350,
        gap: 20,
        overflow: 'hidden'
      },
      quizText: {
        fontSize: 20,
        color: '#fff',
        // fontWeight: '900',
        textAlign: 'center',
      },
      quizBg: {
        borderRadius: 100,
        height: "100%",
        width: '100%',
        resizeMode: 'contain',
        alignItems: 'center',
        justifyContent: 'center',
      },
  title: {
    fontSize: 24,
    color: '#fff',
  },
  earn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%'
  },
  energy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});

export default QuizScreen;
