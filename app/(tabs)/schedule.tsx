import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '../../components/section-header';
import { palette, radius, spacing } from '../../components/theme';
import { communities, events } from '../../data/demo';

const weeklyPlan = [
  { day: 'Даваа', action: 'Өглөөний гүйлт', note: '08:00 • National Garden Park' },
  { day: 'Лхагва', action: 'Кофе ба ярилцлага', note: '19:00 • Downtown Roasters' },
  { day: 'Баасан', action: 'Нээлттэй бүжгийн уулзалт', note: '20:00 • Community Studio танхим' },
  { day: 'Бямба', action: 'Богд уулын өглөөний алхалт', note: '06:30 • Богд Хан уулын эхлэл цэг' },
];

export default function ScheduleScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>Миний 7 хоногийн хэмнэл</Text>
        <Text style={styles.title}>Хэв маяг төлөвлөгч</Text>

        <LinearGradient
          colors={['#6f4cff', '#9d7dff', '#ffc38e']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.scoreCard}
        >
          <View>
            <Text style={styles.scoreLabel}>Тогтвортой байдлын оноо</Text>
            <Text style={styles.scoreValue}>87%</Text>
          </View>
          <View style={styles.scoreBadge}>
            <Ionicons name="flame" size={18} color={palette.accent} />
            <Text style={styles.scoreBadgeText}>12 өдрийн цуврал</Text>
          </View>
        </LinearGradient>

        <SectionHeader title="Энэ 7 хоног" />
        {weeklyPlan.map((item, index) => (
          <View key={item.day} style={styles.planCard}>
            <View style={styles.planIndex}>
              <Text style={styles.planIndexText}>{index + 1}</Text>
            </View>
            <View style={styles.planBody}>
              <Text style={styles.planDay}>{item.day}</Text>
              <Text style={styles.planAction}>{item.action}</Text>
              <Text style={styles.planNote}>{item.note}</Text>
            </View>
          </View>
        ))}

        <SectionHeader title="Нэгдсэн бүлгэмүүд" />
        {communities.map((community) => (
          <View key={community.id} style={styles.communityRow}>
            <View style={styles.communityIcon}>
              <Ionicons name="people" size={18} color={palette.accent} />
            </View>
            <View style={styles.communityBody}>
              <Text style={styles.communityName}>{community.name}</Text>
              <Text style={styles.communityMeta}>{community.nextEvent}</Text>
            </View>
            <Text style={styles.communityRating}>{community.rating.toFixed(1)}</Text>
          </View>
        ))}

        <SectionHeader title="Дараагийн ирц баталгаажуулалт" />
        {events.map((event) => (
          <View key={event.id} style={styles.checkInRow}>
            <Text style={styles.checkInTitle}>{event.title}</Text>
            <Text style={styles.checkInMeta}>
              {event.dateLabel} • {event.location}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: 120,
  },
  eyebrow: {
    fontSize: 13,
    color: palette.textMuted,
  },
  title: {
    marginTop: 6,
    fontSize: 28,
    fontWeight: '800',
    color: palette.text,
  },
  scoreCard: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    padding: spacing.lg,
    borderRadius: radius.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: palette.accent,
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 12 },
  },
  scoreLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.78)',
  },
  scoreValue: {
    marginTop: 8,
    fontSize: 34,
    fontWeight: '800',
    color: palette.surface,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  scoreBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.accent,
  },
  planCard: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: palette.border,
  },
  planIndex: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: palette.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planIndexText: {
    fontWeight: '800',
    color: palette.text,
  },
  planBody: {
    flex: 1,
  },
  planDay: {
    fontSize: 12,
    color: palette.textMuted,
  },
  planAction: {
    marginTop: 4,
    fontSize: 17,
    fontWeight: '800',
    color: palette.text,
  },
  planNote: {
    marginTop: 4,
    fontSize: 13,
    color: palette.textMuted,
  },
  communityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  communityIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: palette.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  communityBody: {
    flex: 1,
  },
  communityName: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.text,
  },
  communityMeta: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textMuted,
  },
  communityRating: {
    fontWeight: '800',
    color: palette.accent,
  },
  checkInRow: {
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: palette.border,
  },
  checkInTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.text,
  },
  checkInMeta: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 18,
    color: palette.textMuted,
  },
});
