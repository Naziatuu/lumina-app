import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SymptomCheckerScreen() {
  const [symptom, setSymptom] = useState('');
  const [severity, setSeverity] = useState(5);
  const [duration, setDuration] = useState('');
  const [frequency, setFrequency] = useState('Constant');

  const handleAnalyze = () => {
    // TODO: plug in your AI / API call here
    console.log({ symptom, severity, duration, frequency });
  };

  const handleViewMedications = () => {
    // TODO: navigate to medications tab or screen
    console.log('View medications');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient colors={['#5483B3', '#052659']} style={styles.header}>
          <Text style={styles.headerTitle}>Symptom Checker</Text>
          <Text style={styles.headerSubtitle}>
            AI-powered health insight tool
          </Text>
        </LinearGradient>

        {/* Symptom form */}
        <View style={styles.card}>
          <Text style={styles.label}>What symptoms are you experiencing?</Text>
          <TextInput
            style={styles.input}
            placeholder="E.g., headache, fever, cough..."
            placeholderTextColor="#7DA0CA"
            value={symptom}
            onChangeText={setSymptom}
            multiline
          />

          <Text style={styles.label}>Severity Level</Text>
          <Slider
            minimumValue={1}
            maximumValue={10}
            step={1}
            value={severity}
            minimumTrackTintColor="#5483B3"
            maximumTrackTintColor="#021024"
            thumbTintColor="#052659"
            onValueChange={setSeverity}
          />
          <View style={styles.severityLabels}>
            <Text style={styles.severityText}>Mild</Text>
            <Text style={styles.severityText}>Moderate</Text>
            <Text style={styles.severityText}>Severe</Text>
          </View>

          <Text style={styles.label}>Duration</Text>
          <TextInput
            style={styles.input}
            placeholder="How long have you had this?"
            placeholderTextColor="#7DA0CA"
            value={duration}
            onChangeText={setDuration}
          />

          <Text style={styles.label}>Frequency</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={frequency}
              onValueChange={(value) => setFrequency(value)}
            >
              <Picker.Item label="Constant" value="Constant" />
              <Picker.Item label="Intermittent" value="Intermittent" />
              <Picker.Item label="Occasional" value="Occasional" />
            </Picker>
          </View>

          <TouchableOpacity style={styles.btnPrimary} onPress={handleAnalyze}>
            <Text style={styles.btnText}>Analyze Symptoms</Text>
          </TouchableOpacity>
        </View>

        {/* AI analysis card */}
        <View style={styles.analysisCard}>
          <Text style={styles.analysisTitle}>AI Analysis</Text>
          <Text style={[styles.riskBadge, styles.riskMedium]}>Medium Risk</Text>

          <Text style={styles.sectionTitle}>Possible Causes</Text>
          <Text style={styles.listItem}>• Common cold or flu</Text>
          <Text style={styles.listItem}>• Allergic reaction</Text>
          <Text style={styles.listItem}>• Sinus infection</Text>

          <Text style={styles.sectionTitle}>Recommended Actions</Text>
          <Text style={styles.recommendation}>
            Rest, stay hydrated, and monitor symptoms. If symptoms persist for
            more than 3 days or worsen, consult a healthcare provider.
          </Text>

          <TouchableOpacity
            style={[styles.btnPrimary, { marginTop: 16 }]}
            onPress={handleViewMedications}
          >
            <Text style={styles.btnText}>View Medications</Text>
          </TouchableOpacity>
        </View>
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
  header: {
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#C1E8FF',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: '#C1E8FF',
    opacity: 0.9,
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
  label: {
    fontWeight: '600',
    color: '#021024',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: '#7DA0CA',
    borderRadius: 15,
    padding: 12,
    marginBottom: 15,
    color: '#021024',
  },
  pickerWrapper: {
    borderWidth: 2,
    borderColor: '#7DA0CA',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
  },
  severityLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 4,
  },
  severityText: {
    fontSize: 12,
    color: '#5483B3',
  },
  btnPrimary: {
    backgroundColor: '#021024',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 4,
  },
  btnText: {
    color: '#C1E8FF',
    fontWeight: '600',
  },
  analysisCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  analysisTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    color: '#021024',
  },
  riskBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    fontWeight: '600',
    fontSize: 14,
    alignSelf: 'flex-start',
  },
  riskMedium: {
    backgroundColor: '#5483B3',
    color: 'white',
  },
  sectionTitle: {
    marginTop: 15,
    fontWeight: '700',
    color: '#021024',
  },
  listItem: {
    color: '#5483B3',
    marginLeft: 10,
    marginTop: 5,
  },
  recommendation: {
    color: '#5483B3',
    marginTop: 10,
    lineHeight: 18,
  },
});