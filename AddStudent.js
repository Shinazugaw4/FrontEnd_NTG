import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const AddStudent = () => {
  const [student_id, setStudentId] = useState('');
  const [full_name, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [year_level, setYearLevel] = useState('');

  const handleSubmit = () => {
    // Validate fields
    if (!student_id || !full_name || !course || !year_level) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    const yearLevelInt = parseInt(year_level);
    if (isNaN(yearLevelInt) || yearLevelInt < 1) {
      Alert.alert('Error', 'Year Level must be a valid number');
      return;
    }
    axios.post(
      'http://127.0.0.1:8000/api/students/',
      {
        student_id,
        full_name,
        course,
        year_level: yearLevelInt,
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
      .then(() => {
        Alert.alert('Success', 'Student added successfully');
        setStudentId('');
        setFullName('');
        setCourse('');
        setYearLevel('');
      })
      .catch(error => {
        if (error.response) {
          console.log('Error response:', error.response.data);
          Alert.alert('Error', `Failed to add student: ${JSON.stringify(error.response.data)}`);
        } else {
          console.log('Error:', error.message);
          Alert.alert('Error', 'Failed to add student');
        }
      });
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Student ID" value={student_id} onChangeText={setStudentId} style={styles.input} />
      <TextInput placeholder="Full Name" value={full_name} onChangeText={setFullName} style={styles.input} />
      <TextInput placeholder="Course" value={course} onChangeText={setCourse} style={styles.input} />
      <TextInput placeholder="Year Level" value={year_level} onChangeText={setYearLevel} keyboardType="numeric" style={styles.input} />
      <Button title="Add Student" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  input: { borderWidth: 1, padding: 10, marginVertical: 5 },
});

export default AddStudent;
