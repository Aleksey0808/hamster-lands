import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
  ImageBackground,
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const ExploreInfoScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const item = route.params?.date; 

  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
          No data available
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <ImageBackground
      source={require('../../assets/bgHome.png')}
      style={styles.backgroundImg}
    >
      <Header navigation={navigation} title={item.title} />
      <Image source={item.imageBig} style={styles.categoryImage} />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.infoContainer}>
            <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
              {item.habitat.title}
            </Text>
            <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
              {item.habitat.text}
            </Text>
            <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
              {item.population.title}
            </Text>
            <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
              {item.population.text}
            </Text>
            <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
              {item.weight.title}
            </Text>
            <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
              {item.weight.text}
            </Text>
            <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
              {item.interestingfact.title}
            </Text>
            <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
              {item.interestingfact.text}
            </Text>
            <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
              {item.description.title}
            </Text>
            <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
              {item.description.text}
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    alignItems: 'center',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  categoryImage: {
    position: 'absolute',
    width: '100%',
    resizeMode: 'cover',
  },
  infoContainer: {
    width: width * 0.9,
    marginBottom: 20,
    backgroundColor: '#F7E2B3',
    borderWidth: 5,
    borderColor: '#A25134',
    borderRadius: 16,
    padding: 10,
    marginTop: 200,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#A25133',
    marginTop: 15,
    marginBottom: 5,
  },
  categoryText: {
    fontSize: 16,
    color: '#A25133',
    lineHeight: 25,
    marginBottom: 15,
  },
});

export default ExploreInfoScreen;