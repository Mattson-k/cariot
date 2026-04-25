import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Theme } from '../theme';
import { useNavigation } from '@react-navigation/native';

export const CaregiverDashboard = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.header}>Caregiver Dashboard</Text>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.devButton}
          >
            <Text style={styles.devButtonText}>SENIOR MODE</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.seniorSection}>
          <Text style={styles.sectionTitle}>Maria (Mom)</Text>
          <View style={styles.timelineCard}>
            <View style={styles.timelineItem}>
              <View style={[styles.dot, styles.completedDot]} />
              <Text style={styles.timelineText}>Ride Booked - 9:30 AM</Text>
            </View>
            <View style={styles.timelineItem}>
              <View style={[styles.dot, styles.activeDot]} />
              <Text style={[styles.timelineText, styles.activeText]}>Driver Arriving - 10:05 AM</Text>
            </View>
            <View style={styles.timelineItem}>
              <View style={styles.dot} />
              <Text style={styles.timelineText}>Drop-off at City General</Text>
            </View>
          </View>
        </View>

        <View style={styles.seniorSection}>
          <Text style={styles.sectionTitle}>Upcoming Actions</Text>
          <View style={styles.actionCard}>
            <Text style={styles.actionText}>Confirm return trip for 1:00 PM?</Text>
            <View style={styles.buttonRow}>
              <View style={styles.smallButton}><Text style={styles.smallButtonText}>Yes</Text></View>
              <View style={[styles.smallButton, styles.grayButton]}><Text style={styles.smallButtonText}>Not yet</Text></View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    padding: Theme.spacing.medium,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: Theme.spacing.medium,
  },
  devButton: {
    backgroundColor: Theme.colors.primary,
    padding: 8,
    borderRadius: 8,
  },
  devButtonText: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: 'bold',
  },
  header: {
    fontSize: Theme.fontSize.large,
    fontWeight: 'bold',
  },
  seniorSection: {
    marginBottom: Theme.spacing.large,
  },
  sectionTitle: {
    fontSize: Theme.fontSize.medium,
    fontWeight: '600',
    marginBottom: Theme.spacing.small,
  },
  timelineCard: {
    backgroundColor: '#FFFFFF',
    padding: Theme.spacing.medium,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Theme.spacing.small,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#DDD',
    marginRight: Theme.spacing.medium,
  },
  completedDot: {
    backgroundColor: Theme.colors.success,
  },
  activeDot: {
    backgroundColor: Theme.colors.primary,
  },
  timelineText: {
    fontSize: Theme.fontSize.small,
    color: '#666',
  },
  activeText: {
    color: Theme.colors.text,
    fontWeight: 'bold',
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    padding: Theme.spacing.medium,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Theme.colors.primary,
  },
  actionText: {
    fontSize: Theme.fontSize.small,
    marginBottom: Theme.spacing.medium,
  },
  buttonRow: {
    flexDirection: 'row',
  },
  smallButton: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: Theme.spacing.small,
  },
  grayButton: {
    backgroundColor: '#999',
  },
  smallButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
