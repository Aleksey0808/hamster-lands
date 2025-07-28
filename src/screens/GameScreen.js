import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ImageBackground,
  Dimensions,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { useFont } from '../context/FontContext';
import { useHamster } from '../context/HamsterContext';
import ModalGame from '../components/ModalGame';

const { width } = Dimensions.get('window');

const GameScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const { coins, addCoins } = useHamster();
  const { quizData } = route.params;
  console.log('coins', coins)

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [type, setType] = useState(false); 

  const totalQuestions = quizData.length;
  const currentQuestion = quizData[currentQuestionIndex];
  const progress = Math.round((currentQuestionIndex / totalQuestions) * 100);

  const handleOptionPress = (option) => {
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setCorrectAnswers((prev) => prev + 1);
    }
  };
const handleNextPress = () => {
  const isCurrentCorrect = selectedOption === currentQuestion.correctAnswer;
  const totalCorrect = correctAnswers + (isCurrentCorrect ? 1 : 0);
  const success = totalCorrect / totalQuestions >= 0.8;

  if (currentQuestionIndex < totalQuestions - 1) {
    setCurrentQuestionIndex((prev) => prev + 1);
    setSelectedOption(null);
  } else {
    if (success) {
      const newCoins = coins + 10;
      addCoins(10);

      if ([20, 50, 80, 100].includes(newCoins)) {
        setType(false);
        setModalVisible(true);
      } else {
        navigation.navigate('Win');
      }
    } else {
      setType(true);
      setModalVisible(true);
    }
  }
};

const handleModalClose = () => {
  setModalVisible(false);
};


  return (
    <ImageBackground source={require('../../assets/quiz/quizBg.png')} style={styles.backgroundImg}>
      <Header navigation={navigation} title={'Test'} />
      <SafeAreaView style={styles.container}>

        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>

        <View style={styles.quizContainer}>
          {currentQuestion.question ? (
            <Text style={[styles.questionText, { fontFamily: fonts.regular }]}>{currentQuestion.question}</Text>
          ) : (
            <Image style={styles.questionImage} source={currentQuestion.image} />
          )}

          <FlatList
            data={currentQuestion.options}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  selectedOption === item &&
                    (item === currentQuestion.correctAnswer
                      ? styles.correctOption
                      : styles.incorrectOption),
                ]}
                onPress={() => handleOptionPress(item)}
                disabled={!!selectedOption}
              >
                <Text style={[styles.optionText, { fontFamily: fonts.regular }]}>{item}</Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.quizList}
            numColumns={2}
          />

          {selectedOption && (
            <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
              <Image source={require('../../assets/quiz/next.png')} />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      <ModalGame visible={modalVisible} onClose={handleModalClose} type={type} />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: { 
    flex: 1 
  },
  container: { 
    flex: 1, 
    padding: 20 
  },
  progressBarContainer: {
    height: 10,
    width: '100%', 
    backgroundColor: '#000',
    borderRadius: 6, 
    overflow: 'hidden', 
    marginBottom: 20,
  },
  progressBar: { 
    height: '100%', 
    backgroundColor: '#4CD964' 
  },
  quizContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  questionText: {
    fontSize: 22, 
    color: '#FFFFFF', 
    textAlign: 'center',
    marginVertical: 30, 
    paddingHorizontal: 20,
     fontWeight: '600',
  },
  questionImage: { 
    marginBottom: 20 
  },
  optionButton: {
    backgroundColor: '#F7E2B3', 
    padding: 25, 
    borderRadius: 12, 
    borderWidth: 5,
    borderColor: '#A25134', 
    marginBottom: 10, 
    marginHorizontal: 4,
    height: 140, 
    width: (width - 60) / 2, 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  optionText: {
    fontSize: 18, 
    color: '#A25133', 
    fontWeight: '500', 
    textAlign: 'center',
  },
  correctOption: {
     backgroundColor: '#4CAF50' 
    },
  incorrectOption: { 
    backgroundColor: '#F44336' 
  },
  nextButton: { 
    marginTop: 10,
    marginBottom: 20 
  },
  quizList: {},
});

export default GameScreen;
