
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import NoteListScreen from './screens/NoteListScreen';
import NoteDetailScreen from './screens/NoteDetailScreen';
import NoteEditorScreen from './screens/NoteEditorScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#E8EEE8',
          },
          headerTintColor: '#333333',
          headerTitleStyle: {
            fontWeight: 'normal',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={NoteListScreen}
          options={{ title: 'Ghi chú của tôi' }}
        />

        <Stack.Screen
          name="Detail"
          component={NoteDetailScreen}
          options={{ title: 'Chi tiết ghi chú' }}
        />

        <Stack.Screen
          name="Editor"
          component={NoteEditorScreen}
          options={({ route }) => ({
            title: route.params?.note
              ? 'Sửa ghi chú'
              : 'Thêm ghi chú',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
