import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import {
  MaterialIcons
} from '@expo/vector-icons';

export default function TaskItem({
  task,
  onToggle,
  onDelete
}) {
  return (
    <View style={styles.container}>

      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => onToggle(task.id)}
      >
        <Text
          style={[
            styles.text,
            task.completed && styles.completed
          ]}
        >
          {task.title}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onDelete(task.id)}
      >
        <MaterialIcons
          name="delete"
          size={26}
          color="red"
        />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:'#fff',
    marginBottom:10,
    padding:15,
    borderRadius:10
  },

  text:{
    fontSize:16
  },

  completed:{
    textDecorationLine:'line-through',
    color:'gray'
  }
});