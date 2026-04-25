import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { SeniorHomeScreen } from '../screens/SeniorHomeScreen';
import { CaregiverDashboard } from '../screens/CaregiverDashboard';

const Stack = createStackNavigator();

export const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SeniorHome" component={SeniorHomeScreen} />
      <Stack.Screen name="CaregiverDashboard" component={CaregiverDashboard} />
    </Stack.Navigator>
  );
};
