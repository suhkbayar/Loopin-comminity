import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '../../components/section-header';
import { palette, radius, spacing } from '../../components/theme';
import { badges, medals, profile, UserMedal } from '../../data/demo';

const statItems = [
  { key: 'points', label: 'Оноо', value: profile.points, icon: 'flash' as const },
  { key: 'events', label: 'Арга хэмжээ', value: profile.eventsAttended, icon: 'calendar-clear' as const },
  { key: 'communities', label: 'Бүлгэм', value: profile.communitiesJoined, icon: 'people' as const },
];

function getMedalStyle(tone: UserMedal['tone']) {
  switch (tone) {
    case 'gold':
      return {
        colors: ['#fff5d5', '#ffe5a7'] as const,
        iconBg: '#f2b94b',
        accent: '#8f6114',
      };
    case 'silver':
      return {
        colors: ['#f4f7fa', '#dbe3ea'] as const,
        iconBg: '#8fa0b2',
        accent: '#4c6172',
      };
    case 'coral':
    default:
      return {
        colors: ['#fff0eb', '#ffd6ca'] as const,
        iconBg: palette.accent,
        accent: '#a64837',
      };
  }
}

function buildMedalShareText(medal: UserMedal) {
  return `LOOPIN дээр "${medal.title}" медаль авлаа.\n${medal.subtitle}\n${medal.detail}\n\nLOOPIN — Хотын амьдралыг ганцаараа биш, community-тэй хамт.`;
}

export default function ProfileScreen() {
  const handleShare = async (medal: UserMedal, channel: 'instagram' | 'facebook' | 'general') => {
    const message = buildMedalShareText(medal);
    const shareTitle =
      channel === 'instagram'
        ? 'Instagram Story-д хуваалцах'
        : channel === 'facebook'
          ? 'Facebook-д хуваалцах'
          : 'Медалиа хуваалцах';

    await Share.share(
      {
        message,
        title: medal.title,
      },
      {
        dialogTitle: shareTitle,
        subject: `${medal.title} — LOOPIN медаль`,
      },
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#1c2220', '#2a332f', '#39463f']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileCard}
        >
          <View style={styles.profileTopRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AB</Text>
            </View>
            <View style={styles.heroPill}>
              <Ionicons name="flame" size={14} color="#ffcf82" />
              <Text style={styles.heroPillText}>{profile.streak} өдрийн цуврал</Text>
            </View>
          </View>

          <View style={styles.profileBody}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.location}>{profile.location}</Text>
            <Text style={styles.bio}>{profile.bio}</Text>
          </View>

          <View style={styles.heroFooter}>
            <View style={styles.heroBadge}>
              <Ionicons name="trophy" size={14} color="#f7d17b" />
              <Text style={styles.heroBadgeText}>Шилдэг гүйгч</Text>
            </View>
            <View style={styles.heroBadge}>
              <Ionicons name="sparkles" size={14} color="#b6f0db" />
              <Text style={styles.heroBadgeText}>Community MVP</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.statsRow}>
          {statItems.map((item) => (
            <View key={item.key} style={styles.statCard}>
              <View style={styles.statIcon}>
                <Ionicons name={item.icon} size={16} color={palette.accent} />
              </View>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        <LinearGradient
          colors={['#232826', '#171b1a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.highlightCard}
        >
          <View style={styles.highlightIcon}>
            <Ionicons name="qr-code-outline" size={22} color={palette.surface} />
          </View>
          <View style={styles.highlightBody}>
            <Text style={styles.highlightTitle}>QR ирц баталгаажуулалт бэлэн</Text>
            <Text style={styles.highlightText}>
              Таны дараагийн баталгаажсан ирц бүртгэгдмэгц “Өглөөний хүн” тэмдэг нээгдэнэ.
            </Text>
          </View>
        </LinearGradient>

        <SectionHeader title="Сонирхол" />
        <View style={styles.tags}>
          {profile.interests.map((item) => (
            <View key={item} style={styles.tag}>
              <Text style={styles.tagText}>{item}</Text>
            </View>
          ))}
        </View>

        <SectionHeader title="Медаль" actionLabel={`${medals.length} авсан`} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.medalsRow}
        >
          {medals.map((medal) => {
            const medalStyle = getMedalStyle(medal.tone);

            return (
              <LinearGradient
                key={medal.id}
                colors={medalStyle.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.medalCard}
              >
                <View style={styles.medalHeader}>
                  <View style={[styles.medalIcon, { backgroundColor: medalStyle.iconBg }]}>
                    <Ionicons name="trophy" size={18} color="#fff" />
                  </View>
                  <Text style={[styles.medalChip, { color: medalStyle.accent }]}>Top Medal</Text>
                </View>
                <Text style={styles.medalTitle}>{medal.title}</Text>
                <Text style={styles.medalSubtitle}>{medal.subtitle}</Text>
                <Text style={styles.medalText}>{medal.detail}</Text>
                <View style={styles.medalActions}>
                  <Pressable
                    style={styles.medalButton}
                    onPress={() => handleShare(medal, 'instagram')}
                  >
                    <Ionicons name="logo-instagram" size={14} color={palette.text} />
                    <Text style={styles.medalButtonText}>Story</Text>
                  </Pressable>
                  <Pressable
                    style={styles.medalButton}
                    onPress={() => handleShare(medal, 'facebook')}
                  >
                    <Ionicons name="logo-facebook" size={14} color={palette.text} />
                    <Text style={styles.medalButtonText}>Facebook</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.medalButton, styles.medalButtonPrimary]}
                    onPress={() => handleShare(medal, 'general')}
                  >
                    <Ionicons name="share-social" size={14} color={palette.surface} />
                    <Text style={styles.medalButtonPrimaryText}>Share</Text>
                  </Pressable>
                </View>
              </LinearGradient>
            );
          })}
        </ScrollView>

        <SectionHeader title="Тэмдэг" actionLabel={`${profile.streak} өдрийн дараалал`} />
        {badges.map((badge) => (
          <View key={badge.id} style={styles.badgeCard}>
            <View style={styles.badgeIcon}>
              <Ionicons name="ribbon-outline" size={18} color={palette.accent} />
            </View>
            <View style={styles.badgeBody}>
              <Text style={styles.badgeTitle}>{badge.label}</Text>
              <Text style={styles.badgeText}>{badge.description}</Text>
            </View>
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
  profileCard: {
    padding: spacing.lg,
    borderRadius: 34,
    overflow: 'hidden',
  },
  profileTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: palette.surface,
  },
  heroPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  heroPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.surface,
  },
  profileBody: {
    marginTop: spacing.lg,
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: palette.surface,
  },
  location: {
    marginTop: 5,
    fontSize: 13,
    color: 'rgba(255,255,255,0.68)',
  },
  bio: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.82)',
  },
  heroFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.surface,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  statCard: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: palette.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    marginTop: spacing.md,
    fontSize: 24,
    fontWeight: '800',
    color: palette.text,
  },
  statLabel: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textMuted,
  },
  highlightCard: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    padding: spacing.lg,
    borderRadius: radius.xl,
  },
  highlightIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  highlightBody: {
    flex: 1,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: palette.surface,
  },
  highlightText: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: '#d7dbd5',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#f1eee7',
    borderWidth: 1,
    borderColor: '#e9e3d7',
  },
  tagText: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.text,
  },
  medalsRow: {
    paddingBottom: spacing.sm,
    paddingRight: spacing.md,
  },
  medalCard: {
    width: 250,
    marginRight: spacing.md,
    padding: spacing.md,
    borderRadius: 28,
    overflow: 'hidden',
  },
  medalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medalIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medalChip: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  medalTitle: {
    marginTop: spacing.lg,
    fontSize: 20,
    fontWeight: '800',
    color: palette.text,
  },
  medalSubtitle: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(23,23,23,0.58)',
  },
  medalText: {
    marginTop: spacing.sm,
    fontSize: 13,
    lineHeight: 20,
    color: 'rgba(23,23,23,0.68)',
  },
  medalActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: spacing.lg,
  },
  medalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minWidth: 92,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.56)',
    borderWidth: 1,
    borderColor: 'rgba(23,23,23,0.06)',
  },
  medalButtonPrimary: {
    backgroundColor: palette.text,
    borderColor: palette.text,
  },
  medalButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: palette.text,
  },
  medalButtonPrimaryText: {
    fontSize: 11,
    fontWeight: '700',
    color: palette.surface,
  },
  badgeCard: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: '#efe8db',
  },
  badgeIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: palette.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeBody: {
    flex: 1,
  },
  badgeTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: palette.text,
  },
  badgeText: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: palette.textMuted,
  },
});
