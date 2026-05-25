import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Community } from "../data/demo";
import { HeroImage } from "./hero-image";
import { palette, radius, spacing } from "./theme";

type CommunityCardProps = {
  community: Community;
  compact?: boolean;
};

export function CommunityCard({
  community,
  compact = false,
}: CommunityCardProps) {
  return (
    <Pressable
      style={[styles.card, compact && styles.compactCard]}
      onPress={() => router.push(`/community/${community.id}`)}
    >
      <HeroImage
        source={community.coverImage}
        style={[styles.cover, compact && styles.compactCover]}
      />
      <View style={styles.overlayBadge}>
        <Ionicons name="sparkles" size={12} color={palette.surface} />
        <Text style={styles.overlayText}>{community.category}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">{community.name}</Text>
          {community.verified ? (
            <View style={styles.verified}>
              <Ionicons
                name="checkmark-circle"
                size={14}
                color={palette.accent}
              />
            </View>
          ) : null}
        </View>
        <Text style={styles.tagline}>{community.tagline}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons
              name="location-outline"
              size={14}
              color={palette.textMuted}
            />
            <Text style={styles.metaText}>{community.location}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons
              name="people-outline"
              size={14}
              color={palette.textMuted}
            />
            <Text style={styles.metaText}>{community.members}</Text>
          </View>
        </View>
        <View style={styles.footer}>
          <Text style={styles.price}>{community.priceLabel}</Text>
          <Text style={styles.nextEvent}>{community.nextEvent}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 286,
    backgroundColor: palette.surface,
    borderRadius: radius.xl,
    overflow: "hidden",
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: palette.shadow,
    shadowOpacity: 0.16,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 22,
    elevation: 5,
  },
  compactCard: {
    width: "100%",
    marginRight: 0,
    marginBottom: spacing.md,
  },
  cover: {
    height: 210,
  },
  compactCover: {
    height: 180,
  },
  overlayBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(111, 76, 255, 0.86)",
  },
  overlayText: {
    color: palette.surface,
    fontSize: 12,
    fontWeight: "700",
  },
  content: {
    padding: spacing.md,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: palette.text,
  },
  verified: {
    width: 22,
    alignItems: "center",
  },
  tagline: {
    marginTop: spacing.xs,
    fontSize: 13,
    lineHeight: 20,
    color: palette.textMuted,
  },
  metaRow: {
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    flex: 1,
    fontSize: 12,
    color: palette.textMuted,
  },
  footer: {
    marginTop: spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 15,
    fontWeight: "800",
    color: palette.text,
  },
  nextEvent: {
    fontSize: 11,
    color: palette.accent,
    fontWeight: "800",
    backgroundColor: palette.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
});
