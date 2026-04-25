import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Theme } from '../theme';
import { useNavigation } from '@react-navigation/native';

export const SeniorHomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.header}>Hello, Maria</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('CaregiverDashboard')}
            style={styles.devButton}
          >
            <Text style={styles.devButtonText}>DEV: CAREGIVER</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.statusCard}>
          <Text style={styles.statusLabel}>Next Ride:</Text>
          <Text style={styles.statusValue}>10:15 AM to Dr. Smith</Text>
        </View>

        <TouchableOpacity style={styles.largeButton}>
          <Text style={styles.buttonText}>I AM READY</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.largeButton, styles.secondaryButton]}>
          <Text style={styles.buttonText}>I AM INSIDE</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.largeButton, styles.dangerButton]}>
          <Text style={styles.buttonText}>HELP</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    padding: Theme.spacing.large,
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.large,
  },
  devButton: {
    backgroundColor: '#EEE',
    padding: 8,
    borderRadius: 8,
  },
  devButtonText: {
    fontSize: 10,
    color: '#666',
  },
  header: {
    fontSize: Theme.fontSize.xlarge,
    fontWeight: 'bold',
    color: Theme.colors.text,
    textAlign: 'center',
  },
  statusCard: {
    backgroundColor: Theme.colors.card,
    padding: Theme.spacing.large,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Theme.colors.text,
  },
  statusLabel: {
    fontSize: Theme.fontSize.medium,
    color: Theme.colors.text,
  },
  statusValue: {
    fontSize: Theme.fontSize.large,
    fontWeight: 'bold',
    color: Theme.colors.primary,
  },
  largeButton: {
    backgroundColor: Theme.colors.primary,
    height: 100,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: Theme.spacing.medium,
  },
  secondaryButton: {
    backgroundColor: Theme.colors.success,
  },
  dangerButton: {
    backgroundColor: Theme.colors.danger,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: Theme.fontSize.large,
    fontWeight: 'bold',
  },
});
