import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

const [darkMode, setDarkMode] = useState(false);
import { Ionicons } from '@expo/vector-icons';

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;

    onAdd(text);
    setText('');
  };

  return (
  <View
    style={[
      styles.container,
      {
        backgroundColor: darkMode
          ? '#121212'
          : '#F3F4F6'
      }
    ]}
  >

    <TouchableOpacity
      style={styles.themeButton}
      onPress={() => setDarkMode(!darkMode)}
    >
      <Ionicons
        name={darkMode ? 'sunny' : 'moon'}
        size={28}
        color={darkMode ? '#FFD700' : '#333'}
      />
    </TouchableOpacity>

    <TaskInput
      onAdd={addTask}
      darkMode={darkMode}
    />

    <FilterButtons
      current={filter}
      setCurrent={setFilter}
    />

    <FlatList
      data={filteredTasks}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TaskItem
          task={item}
          onToggle={toggleTask}
          onDelete={deleteTask}
          darkMode={darkMode}
        />
      )}
    />

  </View>
);
}

const styles = StyleSheet.create({
  container:{
    flexDirection:'row',
    marginBottom:20
  },
  input:{
    flex:1,
    backgroundColor:'#fff',
    borderRadius:10,
    padding:12
  },
  button:{
    marginLeft:10,
    backgroundColor:'#6C63FF',
    padding:12,
    borderRadius:10
  }
});