import React, { useRef, useState } from 'react';
import {
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { width, height } = Dimensions.get('window');

const MapScreen = ({ navigation }) => {
  const fonts = useFont();
  const scrollViewRef = useRef(null);
  const [scrollX, setScrollX] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [currentMark, setCurrentMark] = useState(0);

const markImages = [
  { id: 1, image: require('../../assets/map/1.png'), },
  { id: 2, image: require('../../assets/map/2.png'), },
  { id: 3, image: require('../../assets/map/3.png'), },
  { id: 4, image: require('../../assets/map/4.png'), },
  { id: 5, image: require('../../assets/map/5.png'), },
];


  const scrollLeft = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: Math.max(0, scrollX - width * 0.5),
        animated: true,
      });
    }
  };

  const scrollRight = () => {
    if (scrollViewRef.current) {
      const maxScrollX = Math.max(0, contentWidth - width);
      scrollViewRef.current.scrollTo({
        x: Math.min(scrollX + width * 0.5, maxScrollX),
        animated: true,
      });
    }
  };

  const handleMarkPress = (id) => {
    setCurrentMark(id)
  };

  return (
    <ImageBackground
      source={require('../../assets/quiz/quizBg.png')}
      style={styles.backgroundImg}
    >
      <Header navigation={navigation} title={'Map'} />
      <SafeAreaView style={styles.container}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          onScroll={(e) => setScrollX(e.nativeEvent.contentOffset.x)}
          onContentSizeChange={(w) => setContentWidth(w)}
          scrollEventThrottle={16}
        >
          <Image
            source={require('../../assets/map/map.png')}
            style={styles.mapImage}
            resizeMode="contain"
          />
          <TouchableOpacity style={styles.mark}  onPress={() => handleMarkPress(1)}>
            {currentMark === 1 ? <Image source={require('../../assets/map/1.png')} /> : <Image source={require('../../assets/map/mark.png')} />}
          </TouchableOpacity>
             <TouchableOpacity style={styles.mark2}  onPress={() => handleMarkPress(2)}>
            {currentMark === 2 ? <Image source={require('../../assets/map/2.png')} /> : <Image source={require('../../assets/map/mark.png')} />}
          </TouchableOpacity>
             <TouchableOpacity style={styles.mark3}  onPress={() => handleMarkPress(3)}>
            {currentMark === 3 ? <Image source={require('../../assets/map/3.png')} /> : <Image source={require('../../assets/map/mark.png')} />}
          </TouchableOpacity>
             <TouchableOpacity style={styles.mark4}  onPress={() => handleMarkPress(4)}>
            {currentMark === 4 ? <Image source={require('../../assets/map/4.png')} /> : <Image source={require('../../assets/map/mark.png')} />}
          </TouchableOpacity>
             <TouchableOpacity style={styles.mark5}  onPress={() => handleMarkPress(5)}>
            {currentMark === 5 ? <Image source={require('../../assets/map/5.png')} /> : <Image source={require('../../assets/map/mark.png')} />}
          </TouchableOpacity>
        </ScrollView>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.arrowButton} onPress={scrollLeft}>
            <Image
              source={require('../../assets/map/arrowLeft.png')}
              style={styles.arrowImage}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.arrowButton} onPress={scrollRight}>
            <Image
              source={require('../../assets/map/arrowRight.png')}
              style={styles.arrowImage}
            />
          </TouchableOpacity>
        </View>
          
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
  },
  scrollContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapImage: {
    width: width * 2,
    height: height * 0.7,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.9,
    padding: 20,
    position: 'absolute',
    bottom: 20,
  },
  arrowButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowImage: {
    resizeMode: 'contain',
  },
  mark: {
    position: 'absolute',
    top: 330,
    left: 90,
  },
  mark2: {
    position: 'absolute',
    bottom: 300,
    left: 180,
  },
  mark3: {
    position: 'absolute',
    top: 380,
    left: 340,
  },
  mark4: {
    position: 'absolute',
    top: 240,
    right: 140,
  },
  mark5: {
    position: 'absolute',
    top: 380,
    right: 200,
  },
});

export default MapScreen;
