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

export default function CommunityScreen() {
  const [comment, setComment] = useState('');

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient colors={['#052659', '#5483B3']} style={styles.header}>
        <Text style={styles.headerTitle}>Community</Text>

        <TouchableOpacity style={styles.headerBtn}>
          <Text style={styles.headerBtnText}>+ New Post</Text>
        </TouchableOpacity>
      </LinearGradient>

      <View style={styles.postCard}>
        <View style={styles.postHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
          <Text style={styles.username}>Maya</Text>
        </View>

        <Text style={styles.postText}>
          🌱 Just finished my morning yoga session. Feeling energized!
        </Text>

        <View style={styles.postActions}>
          <TouchableOpacity>
            <Text style={styles.actionText}>👍 Like</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.actionText}>💬 Comment</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.actionText}>🔗 Share</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.commentSection}>
          <View style={styles.comment}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>J</Text>
            </View>
            <Text style={styles.commentText}>
              Great job Maya! Keep it up 💪
            </Text>
          </View>

          <View style={styles.commentInput}>
            <TextInput
              style={styles.commentField}
              placeholder="Write a comment..."
              value={comment}
              onChangeText={setComment}
            />

            <TouchableOpacity style={styles.sendBtn}>
              <Text style={{ color: 'white' }}>➡️</Text>
            </TouchableOpacity>
          </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#C1E8FF',
  },
  headerBtn: {
    backgroundColor: '#021024',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  headerBtnText: {
    color: '#C1E8FF',
    fontWeight: '600',
  },
  postCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    margin: 16,
    elevation: 4,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#5483B3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#C1E8FF',
    fontWeight: '700',
  },
  username: {
    fontWeight: '600',
    color: '#021024',
  },
  postText: {
    color: '#5483B3',
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#C1E8FF',
    paddingTop: 10,
  },
  actionText: {
    color: '#5483B3',
    fontWeight: '600',
  },
  commentSection: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#C1E8FF',
    paddingTop: 10,
  },
  comment: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  commentText: {
    color: '#021024',
  },
  commentInput: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  commentField: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#7DA0CA',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#052659',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
});
