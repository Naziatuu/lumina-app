import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HealthLibraryScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient colors={['#5483B3', '#052659']} style={styles.header}>
        <Text style={styles.headerTitle}>Health Library</Text>

        <View style={styles.searchBar}>
          <Text style={{ fontSize: 18 }}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search articles..."
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </LinearGradient>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryTabs}
      >
        {['All', 'Diseases', 'Nutrition', 'Fitness', 'Mental Health'].map(
          (tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabBtn,
                activeTab === tab && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={
                  activeTab === tab
                    ? styles.activeTabText
                    : styles.tabText
                }
              >
                {tab}
              </Text>
            </TouchableOpacity>
          )
        )}
      </ScrollView>

      <View style={styles.articleCard}>
        <View style={styles.articleImage}>
          <Text style={{ fontSize: 48 }}>🫀</Text>
        </View>

        <View style={styles.articleContent}>
          <Text style={styles.bookmarkIcon}>🔖</Text>
          <Text style={styles.articleTitle}>
            Understanding Heart Health
          </Text>
          <Text style={styles.articleText}>
            Learn about cardiovascular wellness, prevention strategies,
            and maintaining a healthy heart through lifestyle choices...
          </Text>

          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnText}>Read Article</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.articleCard}>
        <View style={styles.articleImage}>
          <Text style={{ fontSize: 48 }}>🧠</Text>
        </View>

        <View style={styles.articleContent}>
          <Text style={styles.bookmarkIcon}>🔖</Text>
          <Text style={styles.articleTitle}>
            Mental Wellness Guide
          </Text>
          <Text style={styles.articleText}>
            Explore techniques for managing stress, improving
            resilience, and supporting mental health in daily life...
          </Text>

          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnText}>Read Article</Text>
          </TouchableOpacity>
        </View>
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
  searchBar: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  categoryTabs: {
    paddingHorizontal: 16,
    marginVertical: 15,
  },
  tabBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'white',
    marginRight: 10,
  },
  tabText: {
    color: '#052659',
    fontWeight: '600',
  },
  activeTab: {
    backgroundColor: '#052659',
  },
  activeTabText: {
    color: '#C1E8FF',
    fontWeight: '600',
  },
  articleCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    margin: 16,
    elevation: 4,
    overflow: 'hidden',
  },
  articleImage: {
    height: 180,
    backgroundColor: '#5483B3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  articleContent: {
    padding: 20,
  },
  bookmarkIcon: {
    alignSelf: 'flex-end',
    fontSize: 20,
  },
  articleTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#021024',
  },
  articleText: {
    color: '#5483B3',
    fontSize: 14,
    lineHeight: 20,
  },
  btnPrimary: {
    backgroundColor: '#021024',
    padding: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 12,
  },
  btnText: {
    color: '#C1E8FF',
    fontWeight: '600',
  },
});
