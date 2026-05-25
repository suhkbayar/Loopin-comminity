import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import * as React from "react";
import {
  Animated,
  Dimensions,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { CommunityEvent } from "../data/demo";
import { HeroImage } from "./hero-image";
import { palette, spacing } from "./theme";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SWIPE_CARD_WIDTH = Math.min(SCREEN_WIDTH - spacing.lg * 2, 390);
const SWIPE_CARD_HEIGHT = SWIPE_CARD_WIDTH * 1.34;
const SWIPE_THRESHOLD = Math.min(120, SWIPE_CARD_WIDTH * 0.28);
const OFFSCREEN_DISTANCE = SCREEN_WIDTH * 1.2;
const STACK_PREVIEW_COUNT = 3;

type Props = {
  categoryLabel: string;
  events: CommunityEvent[];
};

export function CategoryEventsView({ categoryLabel, events }: Props) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const swipe = React.useRef(new Animated.ValueXY()).current;

  React.useEffect(() => {
    setCurrentIndex(0);
    swipe.setValue({ x: 0, y: 0 });
  }, [events, swipe]);

  const visibleEvents = events.slice(currentIndex, currentIndex + STACK_PREVIEW_COUNT);
  const hasCards = visibleEvents.length > 0;
  const topEvent = visibleEvents[0];

  const resetCardPosition = () => {
    Animated.spring(swipe, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: true,
      friction: 5,
      tension: 72,
    }).start();
  };

  const advanceCard = (
    direction: "left" | "right",
    options?: { eventId?: string; openDetail?: boolean },
  ) => {
    if (!hasCards) {
      return;
    }

    Animated.timing(swipe, {
      toValue: {
        x: direction === "right" ? OFFSCREEN_DISTANCE : -OFFSCREEN_DISTANCE,
        y: direction === "right" ? 40 : -40,
      },
      duration: 220,
      useNativeDriver: true,
    }).start(() => {
      swipe.setValue({ x: 0, y: 0 });

      if (direction === "right" && options?.openDetail && options.eventId) {
        router.push(`/event/${options.eventId}`);
        return;
      }

      setCurrentIndex((prev) => prev + 1);
    });
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gestureState) =>
      Math.abs(gestureState.dx) > 10 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy),
    onPanResponderMove: (_, gestureState) => {
      swipe.setValue({ x: gestureState.dx, y: gestureState.dy * 0.18 });
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx > SWIPE_THRESHOLD) {
        advanceCard("right", {
          eventId: topEvent?.id,
          openDetail: true,
        });
        return;
      }

      if (gestureState.dx < -SWIPE_THRESHOLD) {
        advanceCard("left");
        return;
      }

      resetCardPosition();
    },
    onPanResponderTerminate: resetCardPosition,
  });

  const rotation = swipe.x.interpolate({
    inputRange: [-OFFSCREEN_DISTANCE, 0, OFFSCREEN_DISTANCE],
    outputRange: ["-16deg", "0deg", "16deg"],
  });

  const likeOpacity = swipe.x.interpolate({
    inputRange: [0, SWIPE_THRESHOLD, OFFSCREEN_DISTANCE],
    outputRange: [0, 0.7, 1],
    extrapolate: "clamp",
  });

  const skipOpacity = swipe.x.interpolate({
    inputRange: [-OFFSCREEN_DISTANCE, -SWIPE_THRESHOLD, 0],
    outputRange: [1, 0.7, 0],
    extrapolate: "clamp",
  });

  const nextCardScale = swipe.x.interpolate({
    inputRange: [-OFFSCREEN_DISTANCE, 0, OFFSCREEN_DISTANCE],
    outputRange: [1, 0.96, 1],
    extrapolate: "clamp",
  });

  const nextCardTranslateY = swipe.x.interpolate({
    inputRange: [-OFFSCREEN_DISTANCE, 0, OFFSCREEN_DISTANCE],
    outputRange: [8, 14, 8],
    extrapolate: "clamp",
  });

  const renderSwipeCard = (event: CommunityEvent, stackIndex: number) => {
    const isTopCard = stackIndex === 0;
    const stackScale = 1 - stackIndex * 0.05;
    const stackTranslateY = stackIndex * 16;
    const stackOpacity = 1 - stackIndex * 0.14;
    const animatedStyle = isTopCard
      ? {
          transform: [
            { translateX: swipe.x },
            { translateY: swipe.y },
            { rotate: rotation },
          ],
        }
      : {
          transform: [
            { scale: stackIndex === 1 ? nextCardScale : stackScale },
            {
              translateY:
                stackIndex === 1 ? nextCardTranslateY : stackTranslateY,
            },
          ],
          opacity: stackOpacity,
        };

    return (
      <Animated.View
        key={event.id}
        style={[
          styles.swipeCard,
          styles.stackedCard,
          {
            zIndex: visibleEvents.length - stackIndex,
            opacity: isTopCard ? 1 : stackOpacity,
          },
          animatedStyle,
        ]}
        {...(isTopCard ? panResponder.panHandlers : {})}
      >
        <Pressable
          style={styles.cardPressable}
          onPress={() => router.push(`/event/${event.id}`)}
        >
          <HeroImage source={event.coverImage} style={styles.swipeCover} />
          <LinearGradient
            colors={[
              "rgba(5,7,16,0.02)",
              "rgba(5,7,16,0.18)",
              "rgba(5,7,16,0.94)",
            ]}
            locations={[0.08, 0.44, 1]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          {isTopCard ? (
            <>
              <Animated.View
                pointerEvents="none"
                style={[styles.choiceBadge, styles.skipBadge, { opacity: skipOpacity }]}
              >
                <Text style={styles.choiceBadgeText}>Алгасах</Text>
              </Animated.View>
              <Animated.View
                pointerEvents="none"
                style={[styles.choiceBadge, styles.likeBadge, { opacity: likeOpacity }]}
              >
                <Text style={styles.choiceBadgeText}>Очъё</Text>
              </Animated.View>
            </>
          ) : null}
          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeText}>{event.dateLabel}</Text>
          </View>
          <View style={styles.priceBadge}>
            <Text style={styles.priceBadgeText}>
              {event.standardPrice.toLocaleString()}₮
            </Text>
          </View>
          <View style={styles.swipeContent}>
            <Text style={styles.swipeTitle} numberOfLines={2}>
              {event.title}
            </Text>
            <Text style={styles.swipeSummary} numberOfLines={2}>
              {event.summary}
            </Text>
            <View style={styles.metaRow}>
              <Ionicons
                name="time-outline"
                size={12}
                color="rgba(255,255,255,0.75)"
              />
              <Text style={styles.metaText}>{event.timeLabel}</Text>
            </View>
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
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{categoryLabel}</Text>
        <Text style={styles.count}>{events.length} эвент</Text>
      </View>

      {events.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Одоогоор эвент байхгүй байна</Text>
        </View>
      ) : (
        <View style={styles.allSection}>
          {hasCards ? (
            <>
              <View style={styles.stackArea}>
                {visibleEvents
                  .slice()
                  .reverse()
                  .map((event, reverseIndex) =>
                    renderSwipeCard(
                      event,
                      visibleEvents.length - 1 - reverseIndex,
                    ),
                  )}
              </View>
              <View style={styles.actionRow}>
                <Pressable
                  style={[styles.actionButton, styles.dismissButton]}
                  onPress={() => advanceCard("left")}
                >
                  <Ionicons name="close" size={28} color="#f7f3ff" />
                </Pressable>
                <Pressable
                  style={[styles.actionButton, styles.likeActionButton]}
                  onPress={() =>
                    advanceCard("right", {
                      eventId: topEvent?.id,
                      openDetail: true,
                    })
                  }
                >
                  <Ionicons name="heart" size={24} color="#ffffff" />
                </Pressable>
              </View>
              <Text style={styles.progressText}>
                {Math.min(currentIndex + 1, events.length)}/{events.length}
              </Text>
            </>
          ) : (
            <View style={styles.doneCard}>
              <Text style={styles.doneTitle}>Бүх эвентийг үзлээ</Text>
              <Text style={styles.doneText}>
                Дахин эхлүүлээд category доторх эвентүүдийг дахиж swipe хийж
                үзээрэй.
              </Text>
              <Pressable
                style={styles.restartButton}
                onPress={() => {
                  swipe.setValue({ x: 0, y: 0 });
                  setCurrentIndex(0);
                }}
              >
                <Text style={styles.restartButtonText}>Дахин үзэх</Text>
              </Pressable>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: "#f7f3ff",
  },
  count: {
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(182,155,255,0.9)",
  },
  swipeCard: {
    width: SWIPE_CARD_WIDTH,
    height: SWIPE_CARD_HEIGHT,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "rgba(19,16,34,0.96)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    shadowColor: "#05050b",
    shadowOpacity: 0.32,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 8,
  },
  stackedCard: {
    position: "absolute",
    left: "50%",
    marginLeft: -SWIPE_CARD_WIDTH / 2,
  },
  cardPressable: {
    flex: 1,
  },
  swipeCover: {
    width: "100%",
    height: "100%",
  },
  choiceBadge: {
    position: "absolute",
    top: 26,
    zIndex: 3,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 2,
  },
  skipBadge: {
    left: 18,
    backgroundColor: "rgba(255,108,140,0.18)",
    borderColor: "#ff6c8c",
  },
  likeBadge: {
    right: 18,
    backgroundColor: "rgba(82,218,170,0.18)",
    borderColor: "#52daaa",
  },
  choiceBadgeText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  dateBadge: {
    position: "absolute",
    top: 14,
    left: 14,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  dateBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#ffffff",
  },
  priceBadge: {
    position: "absolute",
    top: 14,
    right: 14,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "rgba(18,12,36,0.82)",
    borderWidth: 1,
    borderColor: "rgba(188,158,255,0.24)",
  },
  priceBadgeText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#f5f0ff",
  },
  swipeContent: {
    position: "absolute",
    bottom: 16,
    left: 14,
    right: 14,
    gap: 6,
  },
  swipeTitle: {
    fontSize: 16,
    fontWeight: "800",
    lineHeight: 21,
    color: "#f7f3ff",
    marginBottom: 4,
  },
  swipeSummary: {
    fontSize: 12,
    lineHeight: 17,
    color: "rgba(227,220,255,0.7)",
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: 11,
    fontWeight: "600",
    color: "rgba(247,243,255,0.82)",
    flex: 1,
  },
  allSection: {
    marginTop: spacing.sm,
  },
  stackArea: {
    height: SWIPE_CARD_HEIGHT + 44,
    justifyContent: "center",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.sm,
    gap: 28,
  },
  actionButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 68,
    height: 68,
    borderRadius: 999,
    shadowColor: "#05050b",
    shadowOpacity: 0.22,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 16,
    elevation: 6,
  },
  dismissButton: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  likeActionButton: {
    backgroundColor: palette.accent,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  progressText: {
    marginTop: spacing.sm,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "800",
    color: "rgba(182,155,255,0.72)",
  },
  doneCard: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 28,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
  },
  doneTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#f7f3ff",
  },
  doneText: {
    marginTop: spacing.sm,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    color: "rgba(220,212,255,0.72)",
  },
  restartButton: {
    marginTop: spacing.md,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: "rgba(180,122,255,0.2)",
    borderWidth: 1,
    borderColor: "rgba(194,150,255,0.28)",
  },
  restartButtonText: {
    fontSize: 12,
    fontWeight: "900",
    color: "#f7f3ff",
  },
  empty: {
    paddingVertical: 48,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "rgba(182,155,255,0.6)",
    fontWeight: "600",
  },
});
