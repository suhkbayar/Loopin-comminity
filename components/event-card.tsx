import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CommunityEvent } from '../data/demo';
import { HeroImage } from './hero-image';
import { palette, radius, spacing } from './theme';

type EventCardProps = {
  event: CommunityEvent;
};

export function EventCard({ event }: EventCardProps) {
  return (
    <Pressable style={styles.card} onPress={() => router.push(`/event/${event.id}`)}>
      <HeroImage source={event.coverImage} style={styles.cover} />
      <View style={styles.dateBadge}>
        <Text style={styles.dateBadgeText}>{event.dateLabel}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.price}>{event.standardPrice.toLocaleString()}₮</Text>
        </View>
        <Text style={styles.summary}>{event.summary}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={14} color={palette.textMuted} />
            <Text style={styles.metaText}>{event.timeLabel}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="people-outline" size={14} color={palette.textMuted} />
            <Text style={styles.metaText}>
              {event.attendeeCount}/{event.maxParticipants} хүн бүртгүүлсэн
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 14,
    elevation: 4,
  },
  cover: {
    height: 210,
  },
  dateBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: palette.surface,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dateBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: palette.text,
  },
  content: {
    padding: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: palette.text,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: palette.text,
  },
  summary: {
    marginTop: spacing.xs,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 20,
  },
  metaRow: {
    marginTop: spacing.md,
    gap: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    color: palette.textMuted,
  },
});
