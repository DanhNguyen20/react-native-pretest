
import React, { useState } from 'react';

import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'MY_NOTES';

export default function NoteEditorScreen({ route, navigation }) {
  const note = route.params?.note;

  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');

  const saveNote = async () => {
    if (title.trim() === '' || content.trim() === '') {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      let notes = data ? JSON.parse(data) : [];

      if (note) {
        notes = notes.map(item => {
          if (item.id === note.id) {
            return {
              ...item,
              title: title.trim(),
              content: content.trim(),
            };
          }

          return item;
        });
      } else {
        const newNote = {
          id: Date.now().toString(),
          title: title.trim(),
          content: content.trim(),
          date: new Date().toLocaleDateString('vi-VN'),
        };

        notes.unshift(newNote);
      }

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notes)
      );

      Alert.alert('Thông báo', 'Lưu ghi chú thành công', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);

    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu ghi chú');
    }
  };

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.titleInput}
        placeholder="Nhập tiêu đề ghi chú"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.contentInput}
        placeholder="Nhập nội dung ghi chú..."
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={saveNote}
      >
        <Text style={styles.buttonText}>
          Lưu ghi chú
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 15,
  },

  titleInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    padding: 13,
    borderRadius: 5,
    marginBottom: 15,
    fontSize: 16,
  },

  contentInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    padding: 13,
    borderRadius: 5,
    fontSize: 15,
    height: 250,
    marginBottom: 15,
  },

  saveButton: {
    backgroundColor: '#DCE8DF',
    padding: 14,
    alignItems: 'center',
    borderRadius: 5,
  },

  buttonText: {
    fontSize: 16,
    color: '#333333',
  },
});
