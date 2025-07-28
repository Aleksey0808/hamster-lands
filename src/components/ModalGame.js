import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const ModalGame = ({ visible, onClose, type }) => {
  const fonts = useFont();
  const navigation = useNavigation();

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        {type ?
          <Image source={require('../../assets/modal/board.png')} />
          :
          <Image source={require('../../assets/modal/boardLevel.png')} />
        }
        
        <TouchableOpacity style={styles.okButton} onPress={() => {
          navigation.navigate('Quiz');
          onClose();
        }}>
        {type ?
          <Image source={require('../../assets/modal/next.png')} />
          :
          <Image source={require('../../assets/modal/ok.png')} />
        }
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.67)',
  },
  modalView: {
    flex: 1,
    // width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },
  buttonImage: {

  },
  wrapperCoin: {
    flexDirection: 'row',
    alignItems: 'center',
  },  
  coin: {
    color: '#fff',
    fontSize: 32,
  },
  totalCoin: {
    position: 'absolute',
    color: '#FFAE22',
    fontSize: 81,
    zIndex: 999,
  },
});

export default ModalGame;