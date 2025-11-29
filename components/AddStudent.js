import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

// ⚠️ PASTE YOUR RENDER URL HERE
const API_URL = "https://backend-folder-o00k.onrender.com/api/students/";

export default function AddStudent({ navigation }) {
  const [form, setForm] = useState({ student_number:'', first_name:'', last_name:'', email:'', course:'', year_level:'' });

  const save = async () => {
    try {
      await axios.post(API_URL, form);
      navigation.goBack();
    } catch (e) { Alert.alert("Error", "Check your inputs"); }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Student ID" style={styles.input} onChangeText={t => setForm({...form, student_number: t})} />
      <TextInput placeholder="First Name" style={styles.input} onChangeText={t => setForm({...form, first_name: t})} />
      <TextInput placeholder="Last Name" style={styles.input} onChangeText={t => setForm({...form, last_name: t})} />
      <TextInput placeholder="Email" style={styles.input} onChangeText={t => setForm({...form, email: t})} />
      <TextInput placeholder="Course" style={styles.input} onChangeText={t => setForm({...form, course: t})} />
      <TextInput placeholder="Year Level" style={styles.input} onChangeText={t => setForm({...form, year_level: t})} />
      <Button title="Save" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 5, backgroundColor: 'white' }
});