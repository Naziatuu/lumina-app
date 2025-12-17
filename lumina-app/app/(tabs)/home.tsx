import { LinearGradient } from 'expo-linear-gradient';
import 'expo-router/entry';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <LinearGradient colors={['#052659', '#5483B3']} style={styles.homeHeader}>
          <Text style={styles.greeting}>Good morning 👋</Text>
          <Text style={styles.subText}>Ready to take care of your health today?</Text>
        </LinearGradient>

        {/* Small steps card */}
        <View style={styles.card}>
          <Text style={styles.quote}>Small steps lead to big health wins 🌱</Text>
        </View>

        {/* Daily wellness tip */}
        <View style={[styles.card, styles.tipCard]}>
          <View style={styles.tipIcon}>
            <Text style={styles.tipIconText}>💡</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>Daily Wellness Tip</Text>
            <Text style={styles.tipText}>
              Drink 8 glasses of water today to stay hydrated and energized!
            </Text>
          </View>
        </View>

        {/* Health library preview */}
        <LinearGradient
          colors={['#7DA0CA', '#5483B3']}
          style={[styles.card, styles.libraryPreview]}
        >
          <Text style={styles.libraryTitle}>Health Library</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.libraryTopics}
          >
            <Text style={styles.topicChip}>🫀 Heart Health</Text>
            <Text style={styles.topicChip}>🧠 Mental Wellness</Text>
            <Text style={styles.topicChip}>🥗 Nutrition Tips</Text>
            <Text style={styles.topicChip}>💪 Fitness</Text>
          </ScrollView>

          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnText}>Explore Library</Text>
          </TouchableOpacity>
        </LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C1E8FF',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  homeHeader: {
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  greeting: {
    fontSize: 26,
    fontWeight: '700',
    color: '#C1E8FF',
  },
  subText: {
    color: '#C1E8FF',
    opacity: 0.9,
    marginTop: 4,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  quote: {
    fontSize: 18,
    fontWeight: '600',
    color: '#021024',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5483B3',
  },
  tipIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tipIconText: {
    fontSize: 22,
  },
  tipTitle: {
    fontWeight: '700',
    color: 'white',
    marginBottom: 2,
  },
  tipText: {
    fontSize: 14,
    color: 'white',
  },
  libraryPreview: {
    marginBottom: 30,
  },
  libraryTitle: {
    color: 'white',
    fontSize: 18,
    marginBottom: 10,
    fontWeight: '600',
  },
  libraryTopics: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  topicChip: {
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
    color: '#052659',
    fontWeight: '500',
  },
  btnPrimary: {
    backgroundColor: '#021024',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  btnText: {
    color: '#C1E8FF',
    fontWeight: '600',
  },
});