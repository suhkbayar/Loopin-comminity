import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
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
      <LinearGradient
        colors={['rgba(5,7,16,0.06)', 'rgba(5,7,16,0.24)', 'rgba(5,7,16,0.9)']}
        locations={[0.1, 0.46, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.coverOverlay}
      />
      <View style={styles.dateBadge}>
        <Text style={styles.dateBadgeText}>{event.dateLabel}</Text>
      </View>
      <View style={styles.priceBadge}>
        <Text style={styles.priceBadgeText}>{event.standardPrice.toLocaleString()}₮</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.summary}>{event.summary}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaPill}>
            <Ionicons name="time-outline" size={14} color="rgba(255,255,255,0.8)" />
            <Text style={styles.metaText}>{event.timeLabel}</Text>
          </View>
          <View style={styles.metaPill}>
            <Ionicons name="people-outline" size={14} color="rgba(255,255,255,0.8)" />
            <Text style={styles.metaText}>
              {event.attendeeCount}/{event.maxParticipants} хүн
            </Text>
          </View>
        </View>
        <View style={styles.footerRow}>
          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={14}
              color="rgba(186,166,255,0.88)"
            />
            <Text numberOfLines={1} style={styles.locationText}>
              {event.location}
            </Text>
          </View>
          <View style={styles.ctaPill}>
            <Text style={styles.ctaText}>Дэлгэрэнгүй</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(19,16,34,0.96)',
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#05050b',
    shadowOpacity: 0.32,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 4,
  },
  cover: {
    height: 220,
  },
  coverOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  dateBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  dateBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#ffffff',
  },
  priceBadge: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(18,12,36,0.82)',
    borderWidth: 1,
    borderColor: 'rgba(188,158,255,0.24)',
  },
  priceBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#f5f0ff',
  },
  content: {
    padding: spacing.md,
    paddingTop: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 26,
    color: '#f7f3ff',
  },
  summary: {
    marginTop: 8,
    color: 'rgba(227,220,255,0.72)',
    fontSize: 13,
    lineHeight: 20,
  },
  metaRow: {
    marginTop: spacing.md,
    gap: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.09)',
  },
  metaText: {
    fontSize: 12,
    color: 'rgba(247,243,255,0.88)',
    fontWeight: '600',
  },
  footerRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  locationRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    flex: 1,
    fontSize: 12,
    color: 'rgba(196,183,255,0.82)',
  },
  ctaPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(111,76,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(164,135,255,0.2)',
  },
  ctaText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#cdb7ff',
  },
});
