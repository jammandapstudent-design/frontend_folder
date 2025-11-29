import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import the screens from your components folder
import StudentList from './components/StudentList';
import AddStudent from './components/AddStudent';
import EditStudent from './components/EditStudent';

// Create the navigator
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Directory">
        
        {/* Screen 1: The List of Students */}
        <Stack.Screen 
          name="Directory" 
          component={StudentList} 
          options={{ title: 'Student Directory' }} 
        />

        {/* Screen 2: The Add Form */}
        <Stack.Screen 
          name="Add" 
          component={AddStudent} 
          options={{ title: 'Add New Student' }} 
        />

        {/* Screen 3: The Edit Form */}
        <Stack.Screen 
          name="Edit" 
          component={EditStudent} 
          options={{ title: 'Edit Student Details' }} 
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}