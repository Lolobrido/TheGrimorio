import React from 'react';

import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';

export default function FilterButtons({
  current,
  setCurrent
}) {
  const filters = [
    'Todas',
    'Pendentes',
    'Concluídas'
  ];

  return (
    <View style={styles.container}>
      {filters.map(filter => (
        <TouchableOpacity
          key={filter}
          style={[
            styles.button,
            current === filter && styles.active
          ]}
          onPress={() => setCurrent(filter)}
        >
          <Text>{filter}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flexDirection:'row',
    justifyContent:'space-around',
    marginBottom:15
  },

  button:{
    padding:10,
    backgroundColor:'#ddd',
    borderRadius:8
  },

  active:{
    backgroundColor:'#6C63FF'
  }
});