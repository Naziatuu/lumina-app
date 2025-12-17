import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FILTERS = ['All', 'Prescription', 'OTC', 'Herbal'] as const;
type FilterType = (typeof FILTERS)[number];

export default function MedicationScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const handleSaveMedication = (name: string) => {
    // TODO: plug in your save logic here
    console.log('Save medication:', name);
  };

  const handleUploadImage = () => {
    // TODO: open image picker / camera
    console.log('Upload medication image');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient colors={['#052659', '#5483B3']} style={styles.header}>
          <Text style={styles.headerTitle}>Medications</Text>
          <Text style={styles.headerSubtitle}>
            AI-assisted treatment recommendations
          </Text>
        </LinearGradient>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerTitle}>⚠️ Important Notice:</Text>
          <Text style={styles.disclaimerText}>
            AI suggestions are educational only. Consult a licensed healthcare
            provider before taking medication.
          </Text>
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterBar}
        >
          {FILTERS.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterBtn,
                activeFilter === filter && styles.activeFilter,
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text
                style={
                  activeFilter === filter
                    ? styles.activeFilterText
                    : styles.filterText
                }
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Medication cards */}
        <View style={styles.medCard}>
          <Text style={styles.medTitle}>Ibuprofen</Text>
          <Text style={styles.medCategory}>
            💊 Pain Relief / Anti-inflammatory
          </Text>
          <Text style={styles.medDetail}>
            <Text style={styles.bold}>Use Case:</Text> Reduces fever and
            relieves pain
          </Text>
          <Text style={styles.medDetail}>
            <Text style={styles.bold}>Dosage:</Text> 200–400mg every 4–6 hours
          </Text>
          <Text style={styles.medDetail}>
            <Text style={styles.bold}>Side Effects:</Text> Stomach upset,
            dizziness
          </Text>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => handleSaveMedication('Ibuprofen')}
          >
            <Text style={styles.btnText}>Save Medication</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.medCard}>
          <Text style={styles.medTitle}>Cetirizine</Text>
          <Text style={styles.medCategory}>🌿 Antihistamine</Text>
          <Text style={styles.medDetail}>
            <Text style={styles.bold}>Use Case:</Text> Relieves allergy symptoms
          </Text>
          <Text style={styles.medDetail}>
            <Text style={styles.bold}>Dosage:</Text> 10mg once daily
          </Text>
          <Text style={styles.medDetail}>
            <Text style={styles.bold}>Side Effects:</Text> Drowsiness, dry mouth
          </Text>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => handleSaveMedication('Cetirizine')}
          >
            <Text style={styles.btnText}>Save Medication</Text>
          </TouchableOpacity>
        </View>

        {/* Upload zone */}
        <TouchableOpacity style={styles.uploadZone} onPress={handleUploadImage}>
          <Text style={styles.uploadIcon}>📸</Text>
          <Text style={styles.uploadTitle}>Upload Medication Image</Text>
          <Text style={styles.uploadSubtitle}>
            AI will analyze your medication
          </Text>
        </TouchableOpacity>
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
  disclaimer: {
    backgroundColor: '#7DA0CA',
    borderLeftWidth: 4,
    borderLeftColor: '#052659',
    padding: 15,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 10,
  },
  disclaimerTitle: {
    fontWeight: '700',
    color: '#021024',
    marginBottom: 4,
  },
  disclaimerText: {
    color: '#021024',
  },
  filterBar: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  filterBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#7DA0CA',
    backgroundColor: 'white',
    marginRight: 10,
  },
  filterText: {
    color: '#052659',
    fontWeight: '600',
  },
  activeFilter: {
    backgroundColor: '#052659',
    borderColor: '#052659',
  },
  activeFilterText: {
    color: '#C1E8FF',
    fontWeight: '600',
  },
  medCard: {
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
  medTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#021024',
    marginBottom: 4,
  },
  medCategory: {
    color: '#052659',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  medDetail: {
    color: '#5483B3',
    marginBottom: 8,
  },
  bold: {
    fontWeight: '700',
    color: '#021024',
  },
  btnPrimary: {
    backgroundColor: '#021024',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: {
    color: '#C1E8FF',
    fontWeight: '600',
  },
  uploadZone: {
    borderWidth: 2,
    borderColor: '#5483B3',
    borderStyle: 'dashed',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 30,
    backgroundColor: 'white',
  },
  uploadIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  uploadTitle: {
    color: '#052659',
    fontWeight: '600',
  },
  uploadSubtitle: {
    color: '#5483B3',
    fontSize: 14,
    marginTop: 5,
  },
});