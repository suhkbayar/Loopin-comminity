import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import * as React from "react";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Community, CommunityEvent } from "../data/demo";
import { HeroImage } from "./hero-image";
import { SectionHeader } from "./section-header";
import { spacing } from "./theme";

const SCREEN_WIDTH = Dimensions.get("window").width;
const CARD_WIDTH = Math.min(188, Math.max(160, SCREEN_WIDTH * 0.42));
const CARD_HEIGHT = CARD_WIDTH * 1.44;

type Props = {
  categoryLabel: string;
  communities: Community[];
  events: CommunityEvent[];
};

export function CategoryHorizontalView({
  categoryLabel,
  communities,
  events,
}: Props) {
  const hasCommunities = communities.length > 0;
  const hasEvents = events.length > 0;

  const renderCommunityCard = (community: Community) => (
    <Pressable
      key={community.id}
      style={styles.card}
      onPress={() => router.push(`/community/${community.id}`)}
    >
      <HeroImage source={community.coverImage} style={styles.cover} />
      <LinearGradient
        colors={["rgba(7,7,14,0.02)", "rgba(7,7,14,0.26)", "rgba(7,7,14,0.92)"]}
        locations={[0.12, 0.48, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {community.name}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="people" size={13} color="rgba(255,255,255,0.9)" />
          <Text style={styles.metaText}>{community.members}</Text>
        </View>
      </View>
    </Pressable>
  );

  const renderEventCard = (event: CommunityEvent) => (
    <Pressable
      key={event.id}
      style={styles.card}
      onPress={() => router.push(`/event/${event.id}`)}
    >
      <HeroImage source={event.coverImage} style={styles.cover} />
      <LinearGradient
        colors={["rgba(7,7,14,0.02)", "rgba(7,7,14,0.26)", "rgba(7,7,14,0.92)"]}
        locations={[0.12, 0.48, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.dateBadge}>
        <Text style={styles.dateBadgeText}>{event.dateLabel}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {event.title}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons
            name="location-outline"
            size={12}
            color="rgba(186,166,255,0.88)"
          />
          <Text style={styles.metaText} numberOfLines={1}>
            {event.location}
          </Text>
        </View>
      </View>
    </Pressable>
  );

  if (!hasCommunities && !hasEvents) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyText}>Одоогоор контент байхгүй байна</Text>
      </View>
    );
  }

  return (
    <View>
      {hasCommunities && (
        <>
          <SectionHeader
            title={`Сургалт`}
            actionLabel="Бүгдийг харах"
            titleColor="#f7f3ff"
            actionColor="#b69bff"
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.list}
            snapToInterval={CARD_WIDTH + spacing.md}
            decelerationRate="fast"
          >
            {communities.map(renderCommunityCard)}
          </ScrollView>
        </>
      )}

      {hasEvents && (
        <>
          <SectionHeader
            title={`Көүч`}
            actionLabel="Бүгдийг харах"
            titleColor="#f7f3ff"
            actionColor="#b69bff"
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.list}
            snapToInterval={CARD_WIDTH + spacing.md}
            decelerationRate="fast"
          >
            {events.map(renderEventCard)}
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginRight: spacing.md,
    borderRadius: 26,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    shadowColor: "#000000",
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
  },
  cover: {
    width: "100%",
    height: "100%",
  },
  cardContent: {
    position: "absolute",
    right: 14,
    bottom: 14,
    left: 14,
  },
  cardTitle: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: "800",
    color: "#ffffff",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 7,
  },
  metaText: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255,255,255,0.9)",
    flex: 1,
  },
  dateBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  dateBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    color: "#ffffff",
  },
  list: {
    paddingRight: spacing.lg,
    paddingBottom: spacing.xl,
  },
  emptyWrap: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "rgba(182,155,255,0.6)",
    fontWeight: "600",
  },
});
