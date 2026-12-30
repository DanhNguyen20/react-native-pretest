
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.title}>
        {note.title}
      </Text>

      <Text style={styles.content} numberOfLines={2}>
        {note.content}
      </Text>

      <Text style={styles.date}>
        {note.date}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 5,
  },

  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },

  content: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 10,
  },

  date: {
    fontSize: 12,
    color: '#888888',
  },
});
