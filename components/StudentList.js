import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import { useIsFocused } from '@react-navigation/native';

// ⚠️ PASTE YOUR RENDER URL HERE (Make sure it ends with /api/students/)
const API_URL = "https://backend-folder-o00k.onrender.com/api/students/";

export default function StudentList({ navigation }) {
  const [students, setStudents] = useState([]);
  const isFocused = useIsFocused(); // This hook tells us when the screen is visible

  // Fetch data whenever the screen is focused (loaded or returned to)
  useEffect(() => {
    if (isFocused) {
      fetchStudents();
    }
  }, [isFocused]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(API_URL + id + "/");
      Alert.alert("Success", "Student deleted");
      fetchStudents(); // Refresh the list immediately
    } catch (error) {
      Alert.alert("Error", "Could not delete student");
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('Edit', { student: item })}
    >
      <View style={styles.textContainer}>
        <Text style={styles.name}>{item.last_name}, {item.first_name}</Text>
        <Text style={styles.details}>{item.course} - Year {item.year_level}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>
      
      <Button 
        title="Delete" 
        color="red" 
        onPress={() => deleteStudent(item.id)} 
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button 
          title="Add New Student" 
          onPress={() => navigation.navigate('Add')} 
        />
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: '#666',
  },
  email: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});