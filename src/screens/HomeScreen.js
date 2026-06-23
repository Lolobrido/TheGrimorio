import React, {
  useState,
  useEffect
} from 'react';

import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import TaskInput from '../components/TaskInput';
import TaskItem from '../components/TaskItem';
import FilterButtons from '../components/FilterButtons';

import {
  saveTasks,
  loadTasks
} from '../utils/storage';

export default function HomeScreen() {

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('Todas');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    async function fetchTasks() {
      const data = await loadTasks();
      setTasks(data);
    }

    fetchTasks();
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (title) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      completed: false
    };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed
            }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter(task => task.id !== id)
    );
  };

  const filteredTasks = tasks.filter(task => {

    if (filter === 'Pendentes')
      return !task.completed;

    if (filter === 'Concluídas')
      return task.completed;

    return true;
  });

  return (
    <View style={styles.container}>

      <TaskInput onAdd={addTask} />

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
          />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:20,
    paddingTop:60,
    backgroundColor:'#F3F4F6'
  }
});