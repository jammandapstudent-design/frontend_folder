import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, Text } from 'react-native';
import axios from 'axios';

// ⚠️ Make sure this matches your Render URL
const API_URL = "https://backend-folder-o00k.onrender.com/api/students/";

export default function EditStudent({ route, navigation }) {
  // 1. Get the existing student data passed from the list
  const { student } = route.params; 

  // 2. Set the initial state to the student's current details
  const [form, setForm] = useState({
    student_number: student.student_number,
    first_name: student.first_name,
    last_name: student.last_name,
    email: student.email,
    course: student.course,
    year_level: student.year_level.toString() // Convert number to string for text input
  });

  const updateStudent = async () => {
    try {
      // 3. Send PUT request to specific ID (e.g., .../api/students/5/)
      await axios.put(`${API_URL}${student.id}/`, {
        ...form,
        year_level: parseInt(form.year_level) // Convert string back to number
      });
      
      Alert.alert("Success", "Student updated successfully!");
      navigation.goBack(); // Go back to the list
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Could not update student.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Editing: {student.last_name}, {student.first_name}</Text>

      <TextInput 
        value={form.student_number} 
        style={styles.input} 
        placeholder="Student No."
        onChangeText={(text) => setForm({...form, student_number: text})} 
      />
      
      <TextInput 
        value={form.first_name} 
        style={styles.input} 
        placeholder="First Name"
        onChangeText={(text) => setForm({...form, first_name: text})} 
      />
      
      <TextInput 
        value={form.last_name} 
        style={styles.input} 
        placeholder="Last Name"
        onChangeText={(text) => setForm({...form, last_name: text})} 
      />
      
      <TextInput 
        value={form.email} 
        style={styles.input} 
        placeholder="Email"
        onChangeText={(text) => setForm({...form, email: text})} 
      />
      
      <TextInput 
        value={form.course} 
        style={styles.input} 
        placeholder="Course"
        onChangeText={(text) => setForm({...form, course: text})} 
      />
      
      <TextInput 
        value={form.year_level} 
        style={styles.input} 
        placeholder="Year Level"
        keyboardType="numeric"
        onChangeText={(text) => setForm({...form, year_level: text})} 
      />

      <View style={{marginTop: 20}}>
        <Button title="Update Student" onPress={updateStudent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  header: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 15, 
    marginBottom: 10, 
    borderRadius: 8, 
    backgroundColor: 'white',
    fontSize: 16
  }
});