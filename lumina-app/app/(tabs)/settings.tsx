import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SettingsScreen() {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient colors={['#052659', '#5483B3']} style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>
          Customize your experience
        </Text>
      </LinearGradient>

      <View style={styles.settingsGrid}>
        <TouchableOpacity style={styles.settingCard}>
          <Text style={styles.settingIcon}>🌙</Text>
          <Text style={styles.settingText}>Dark Mode</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingCard}>
          <Text style={styles.settingIcon}>🔔</Text>
          <Text style={styles.settingText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingCard}>
          <Text style={styles.settingIcon}>🌐</Text>
          <Text style={styles.settingText}>Language</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingCard}>
          <Text style={styles.settingIcon}>🔒</Text>
          <Text style={styles.settingText}>Privacy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingCard}>
          <Text style={styles.settingIcon}>👤</Text>
          <Text style={styles.settingText}>Account</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingCard}>
          <Text style={styles.settingIcon}>❓</Text>
          <Text style={styles.settingText}>Help</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C1E8FF',
  },
  header: {
    padding: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#C1E8FF',
  },
  headerSubtitle: {
    color: '#C1E8FF',
    opacity: 0.9,
    marginTop: 4,
  },
  settingsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 20,
  },
  settingCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    width: '45%',
    marginBottom: 15,
    elevation: 4,
  },
  settingIcon: {
    fontSize: 36,
    marginBottom: 10,
  },
  settingText: {
    fontWeight: '600',
    color: '#021024',
  },
});
