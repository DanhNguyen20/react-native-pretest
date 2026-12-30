
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'MY_NOTES';

export default function NoteDetailScreen({ route, navigation }) {
  const { note } = route.params;

  const deleteNote = () => {
    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc muốn xóa ghi chú này không?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          onPress: async () => {
            try {
              const data = await AsyncStorage.getItem(STORAGE_KEY);
              const notes = data ? JSON.parse(data) : [];

              const newNotes = notes.filter(
                item => item.id !== note.id
              );

              await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(newNotes)
              );

              navigation.goBack();
            } catch (error) {
              Alert.alert('Thông báo', 'Không thể xóa ghi chú');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {note.title}
      </Text>

      <Text style={styles.date}>
        Ngày tạo: {note.date}
      </Text>

      <View style={styles.line} />

      <Text style={styles.content}>
        {note.content}
      </Text>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() =>
          navigation.navigate('Editor', { note: note })
        }
      >
        <Text style={styles.buttonText}>
          Chỉnh sửa
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={deleteNote}
      >
        <Text style={styles.buttonText}>
          Xóa ghi chú
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },

  date: {
    fontSize: 13,
    color: '#777777',
  },

  line: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginVertical: 18,
  },

  content: {
    fontSize: 16,
    lineHeight: 25,
    color: '#333333',
    flex: 1,
  },

  editButton: {
    backgroundColor: '#DCE8DF',
    padding: 13,
    alignItems: 'center',
    borderRadius: 5,
    marginBottom: 10,
  },

  deleteButton: {
    backgroundColor: '#E8DCDC',
    padding: 13,
    alignItems: 'center',
    borderRadius: 5,
  },

  buttonText: {
    color: '#333333',
    fontSize: 15,
  },
});
