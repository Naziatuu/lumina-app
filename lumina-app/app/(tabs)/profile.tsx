import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient colors={['#5483B3', '#052659']} style={styles.header}>
        <View style={styles.profileAvatar}>
          <Text style={{ fontSize: 48 }}>👤</Text>
        </View>

        <Text style={styles.headerTitle}>Maya Johnson</Text>
        <Text style={styles.headerSubtitle}>Health Enthusiast</Text>
      </LinearGradient>

      <View style={styles.profileTabs}>
        <TouchableOpacity style={styles.profileTab}>
          <Text style={styles.profileTabIcon}>📊</Text>
          <Text style={styles.profileTabText}>Health Stats</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileTab}>
          <Text style={styles.profileTabIcon}>💊</Text>
          <Text style={styles.profileTabText}>Medications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileTab}>
          <Text style={styles.profileTabIcon}>📚</Text>
          <Text style={styles.profileTabText}>Library</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileTab}>
          <Text style={styles.profileTabIcon}>⚙️</Text>
          <Text style={styles.profileTabText}>Settings</Text>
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
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#C1E8FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#C1E8FF',
  },
  headerSubtitle: {
    color: '#C1E8FF',
    opacity: 0.9,
    marginTop: 5,
  },
  profileTabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 20,
  },
  profileTab: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    width: '45%',
    marginBottom: 15,
    elevation: 4,
  },
  profileTabIcon: {
    fontSize: 36,
    marginBottom: 10,
  },
  profileTabText: {
    fontWeight: '600',
    color: '#021024',
  },
});
