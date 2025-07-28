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
import hamsterInfo from '../data/hamsterInfo';
import Header from '../components/Header';

const { width, height } = Dimensions.get('window');

const ExploreScreen = ({ navigation }) => {

  const renderCategory = ({ item }) => {
    return(
      <TouchableOpacity 
          style={styles.categoryCard} 
          onPress={() => navigation.navigate('ExploreInfo', { date: item, })}
      >
          <Image source={ item.image } style={styles.categoryImage} />
      </TouchableOpacity>
    )
  };
  
  return (
      <ImageBackground
        source={require('../../assets/bgHome.png')}
        style={styles.backgroundImg}
      >
      <Header navigation={navigation} title={'Explore'} />
      <SafeAreaView style={styles.container}>
         <FlatList
            data={hamsterInfo}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderCategory}
            numColumns={1} 
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false} 
            showsHorizontalScrollIndicator={false} 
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
    // padding: 20,
    alignItems: 'center',
  },
   listContainer: {
      gap: 10,
    },
    categoryCard: {
      flex: 1, 
    },
    categoryImage: {
      resizeMode: 'contain',
    },
});

export default ExploreScreen;