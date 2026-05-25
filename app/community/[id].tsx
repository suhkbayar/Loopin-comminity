import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { HeroImage } from "../../components/hero-image";
import { SectionHeader } from "../../components/section-header";
import { palette, radius, spacing } from "../../components/theme";
import { getCommunityById, getEventsForCommunity } from "../../data/demo";

export default function CommunityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const community = getCommunityById(id);

  if (!community) {
    return (
      <SafeAreaView style={styles.missingContainer}>
        <Text style={styles.missingText}>Бүлгэм олдсонгүй.</Text>
      </SafeAreaView>
    );
  }

  const communityEvents = getEventsForCommunity(community.id);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.navRow}>
          <Pressable style={styles.navButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color={palette.text} />
          </Pressable>
          <View style={styles.navActions}>
            <Pressable style={styles.navButton}>
              <Ionicons
                name="share-social-outline"
                size={18}
                color={palette.text}
              />
            </Pressable>
            <Pressable style={styles.navButton}>
              <Ionicons
                name="bookmark-outline"
                size={18}
                color={palette.text}
              />
            </Pressable>
          </View>
        </View>

        <HeroImage source={community.coverImage} style={styles.hero} />

        <View style={styles.summaryCard}>
          <Text style={styles.category}>{community.category}</Text>
          <Text style={styles.title}>{community.name}</Text>
          <Text style={styles.tagline}>{community.tagline}</Text>

          <View style={styles.metaGrid}>
            <View style={styles.metaTile}>
              <Text style={styles.metaValue}>{community.members}</Text>
              <Text style={styles.metaLabel}>Гишүүн</Text>
            </View>
            <View style={styles.metaTile}>
              <Text style={styles.metaValue}>
                {community.rating.toFixed(1)}
              </Text>
              <Text style={styles.metaLabel}>Үнэлгээ</Text>
            </View>
            <View style={styles.metaTile}>
              <Text style={styles.metaValue}>{community.priceLabel}</Text>
              <Text style={styles.metaLabel}>Эхлэх үнэ</Text>
            </View>
          </View>
        </View>

        <Text style={styles.paragraph}>{community.intro}</Text>

        <SectionHeader title="7 хоногийн хуваарь" />
        {community.schedule.map((item) => (
          <View key={item.day} style={styles.scheduleCard}>
            <Text style={styles.scheduleDay}>{item.day}</Text>
            <Text style={styles.scheduleActivity}>{item.activity}</Text>
          </View>
        ))}

        <SectionHeader title="Гишүүнчлэлийн сонголтууд" />
        {community.plans.map((plan) => (
          <View key={plan.id} style={styles.planCard}>
            <View style={styles.planContent}>
              <Text style={styles.planTitle}>{plan.title}</Text>
              <Text style={styles.planNote}>{plan.note}</Text>
            </View>
            <Text style={styles.planPrice}>{plan.price}</Text>
          </View>
        ))}

        <SectionHeader title="Давуу тал" />
        {community.benefits.map((benefit) => (
          <View key={benefit} style={styles.listRow}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={palette.success}
            />
            <Text style={styles.listText}>{benefit}</Text>
          </View>
        ))}

        <SectionHeader title="Ойрын арга хэмжээнүүд" />
        {communityEvents.map((event) => (
          <Pressable
            key={event.id}
            style={styles.eventCard}
            onPress={() => router.push(`/event/${event.id}`)}
          >
            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.eventMeta}>
              {event.dateLabel} • {event.timeLabel}
            </Text>
          </Pressable>
        ))}

        <SectionHeader title="Бүлгэмийн дүрэм" />
        {community.rules.map((rule) => (
          <View key={rule} style={styles.listRow}>
            <Ionicons name="ellipse" size={8} color={palette.accent} />
            <Text style={styles.listText}>{rule}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Дараагийн арга хэмжээ</Text>
          <Text style={styles.footerValue}>{community.nextEvent}</Text>
        </View>
        <Pressable style={styles.cta}>
          <Text style={styles.ctaText}>Бүлгэмд нэгдэх</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  missingContainer: {
    flex: 1,
    backgroundColor: palette.background,
    alignItems: "center",
    justifyContent: "center",
  },
  missingText: {
    color: palette.text,
    fontSize: 16,
    fontWeight: "600",
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: 120,
  },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  navActions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  navButton: {
    width: 42,
    height: 42,
    borderRadius: 999,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    height: 260,
    borderRadius: radius.xl,
  },
  summaryCard: {
    marginTop: -30,
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  category: {
    fontSize: 12,
    fontWeight: "700",
    color: palette.accent,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: "800",
    color: palette.text,
  },
  tagline: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 22,
    color: palette.textMuted,
  },
  metaGrid: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  metaTile: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surfaceSoft,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: "800",
    color: palette.text,
  },
  metaLabel: {
    marginTop: 4,
    fontSize: 11,
    color: palette.textMuted,
  },
  paragraph: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    fontSize: 14,
    lineHeight: 24,
    color: palette.textMuted,
  },
  scheduleCard: {
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: palette.border,
  },
  scheduleDay: {
    fontSize: 12,
    color: palette.textMuted,
  },
  scheduleActivity: {
    marginTop: 5,
    fontSize: 15,
    fontWeight: "700",
    color: palette.text,
  },
  planCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: palette.border,
  },
  planContent: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  planTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: palette.text,
  },
  planNote: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: palette.textMuted,
  },
  planPrice: {
    fontSize: 16,
    fontWeight: "800",
    color: palette.text,
    flexShrink: 0,
    textAlign: "right",
  },
  listRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  listText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: palette.textMuted,
  },
  eventCard: {
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: palette.border,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: palette.text,
  },
  eventMeta: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textMuted,
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: "rgba(248, 244, 255, 0.96)",
    borderTopWidth: 1,
    borderTopColor: palette.border,
  },
  footerLabel: {
    fontSize: 12,
    color: palette.textMuted,
  },
  footerValue: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: "700",
    color: palette.text,
  },
  cta: {
    borderRadius: 999,
    backgroundColor: palette.accent,
    paddingHorizontal: 22,
    paddingVertical: 16,
  },
  ctaText: {
    color: palette.surface,
    fontWeight: "700",
    fontSize: 14,
  },
});
