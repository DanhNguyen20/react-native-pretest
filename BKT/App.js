import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('Chưa lưu nội dung');

  const save = () => {
    if (text.trim() !== '') {
      setResult(text.trim());
    }
  };

  const clear = () => {
    setText('');
    setResult('Chưa lưu nội dung');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung"
        value={text}
        onChangeText={setText}
      />
      <Button title="Lưu" onPress={save} />
      <Button title="Xóa" onPress={clear} />
      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    padding: 10,
  },
  result: {
    marginTop: 10,
    fontSize: 16,
  },
});