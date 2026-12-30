
import React, { useState, useCallback } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

import NoteCard from '../components/NoteCard';

const STORAGE_KEY = 'MY_NOTES';

const SAMPLE_NOTES = [
  {
    id: '1',
    title: 'Kế hoạch học tập',
    content: 'Ôn bài React Native và hoàn thành bài tập trên lớp.',
    date: '30/12/2026',
  },
  {
    id: '2',
    title: 'Công việc hôm nay',
    content: 'Hoàn thành bài tập, đọc tài liệu và kiểm tra lại code.',
    date: '30/12/2026',
  },
  {
    id: '3',
    title: 'Ý tưởng dự án',
    content: 'Làm một ứng dụng ghi chú đơn giản bằng React Native.',
    date: '29/12/2026',
  },
  {
    id: '4',
    title: 'Danh sách cần mua',
    content: 'Vở, bút, sách và một số đồ dùng học tập.',
    date: '28/12/2026',
  },
  {
    id: '5',
    title: 'Ghi chú cá nhân',
    content: 'Sắp xếp thời gian hợp lý và cố gắng hoàn thành công việc.',
    date: '27/12/2026',
  },
];

export default function NoteListScreen({ navigation }) {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');

  const loadNotes = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data !== null) {
        setNotes(JSON.parse(data));
      } else {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(SAMPLE_NOTES)
        );

        setNotes(SAMPLE_NOTES);
      }
    } catch (error) {
      Alert.alert('Thông báo', 'Không thể tải ghi chú');
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  );

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Danh sách ghi chú
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm ghi chú..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.count}>
        Có {filteredNotes.length} ghi chú
      </Text>

      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() =>
              navigation.navigate('Detail', { note: item })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Không tìm thấy ghi chú
          </Text>
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('Editor')}
      >
        <Text style={styles.addText}>
          + Thêm ghi chú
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

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333333',
  },

  search: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 5,
    padding: 12,
    marginBottom: 12,
  },

  count: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },

  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777777',
  },

  addButton: {
    backgroundColor: '#DCE8DF',
    padding: 14,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },

  addText: {
    color: '#333333',
    fontSize: 16,
  },
});
