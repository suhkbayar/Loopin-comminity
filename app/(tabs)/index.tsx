import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { CalendarDays, Grid2x2, Heart, Users } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { CategoryEventsView } from "../../components/category-events-view";
import { CategoryHorizontalView } from "../../components/category-horizontal-view";
import { EventCard } from "../../components/event-card";
import { HeroImage } from "../../components/hero-image";
import { SectionHeader } from "../../components/section-header";
import { palette, radius, spacing } from "../../components/theme";
import { communities, events } from "../../data/demo";

const SCREEN_WIDTH = Dimensions.get("window").width;
const TRENDING_CARD_WIDTH = Math.min(188, Math.max(160, SCREEN_WIDTH * 0.42));
const TRENDING_CARD_HEIGHT = TRENDING_CARD_WIDTH * 1.44;
const EVENT_SWIPE_CARD_WIDTH = Math.min(260, SCREEN_WIDTH * 0.68);
const MOOD_SECTION_PADDING = 14;
const MOOD_GRID_GAP = 6;
const MOOD_EMOJI_WIDTH = 18;

const ALL_INTEREST = "Бүгд";

const moodOptions: {
  key: string;
  label: string;
  compactLabel?: boolean;
  emoji: string;
  colors: readonly [string, string];
  borderColor: string;
  glowColor: string;
}[] = [
  {
    key: "chill",
    label: "Chill",
    emoji: "😌",
    colors: ["rgba(118, 96, 193, 0.28)", "rgba(48, 39, 79, 0.92)"],
    borderColor: "rgba(174, 157, 255, 0.16)",
    glowColor: "#8667ff",
  },
  {
    key: "social",
    label: "Social",
    emoji: "🎉",
    colors: ["rgba(255, 148, 110, 0.35)", "rgba(72, 47, 89, 0.96)"],
    borderColor: "rgba(255, 176, 148, 0.16)",
    glowColor: "#ff8d76",
  },
  {
    key: "romantic",
    label: "Romantic",
    emoji: "🌙",
    colors: ["rgba(151, 101, 255, 0.28)", "rgba(49, 36, 87, 0.94)"],
    borderColor: "rgba(195, 164, 255, 0.16)",
    glowColor: "#9c72ff",
  },
  {
    key: "productive",
    label: "Productive",
    compactLabel: true,
    emoji: "☕",
    colors: ["rgba(128, 113, 211, 0.26)", "rgba(47, 42, 78, 0.94)"],
    borderColor: "rgba(184, 172, 255, 0.15)",
    glowColor: "#8f84ff",
  },
  {
    key: "adventure",
    label: "Adventure",
    compactLabel: true,
    emoji: "🙌",
    colors: ["rgba(44, 169, 159, 0.3)", "rgba(26, 63, 76, 0.94)"],
    borderColor: "rgba(93, 210, 203, 0.16)",
    glowColor: "#33c1bc",
  },
  {
    key: "main-character",
    label: "Main Character",
    compactLabel: true,
    emoji: "🗓️",
    colors: ["rgba(175, 96, 221, 0.28)", "rgba(74, 42, 95, 0.94)"],
    borderColor: "rgba(218, 163, 255, 0.16)",
    glowColor: "#c46eff",
  },
];
const quickCategories = [
  {
    key: ALL_INTEREST,
    label: "Бүгд",
    Icon: Grid2x2,
    iconColor: "#ffffff",
    tileColors: ["#b36bff", "#6c34ff"] as const,
    glowColor: "#a467ff",
  },
  {
    key: "Кофе уулзалт",
    label: "Event",
    Icon: CalendarDays,
    iconColor: "#ffffff",
    tileColors: ["#25d4a6", "#159868"] as const,
    glowColor: "#24d1a3",
  },
  {
    key: "Уулын алхалт",
    label: "Үйлчилгээ",
    Icon: Users,
    iconColor: "#ffffff",
    tileColors: ["#ff8c60", "#ff5f3d"] as const,
    glowColor: "#ff885b",
  },
  {
    key: "Фитнес",
    label: "Dately",
    Icon: Heart,
    iconColor: "#ffffff",
    tileColors: ["#ffca28", "#f4a500"] as const,
    glowColor: "#ffc733",
  },
];

const interestCollections: Record<
  string,
  {
    communityIds: string[];
    insight: string;
  }
> = {
  Бүгд: {
    communityIds: communities.map((community) => community.id),
    insight:
      "Танд идэвхтэй амьдрал, шинэ хүрээлэл, утга учиртай уулзалтууд сонирхолтой харагдаж байна. LOOPIN бүх төрлийн тохирох бүлгэм, арга хэмжээг нэг дор санал болгож байна.",
  },
  "Өглөөний гүйлт": {
    communityIds: ["morning-run"],
    insight:
      "Та өглөөг идэвхтэй эхлүүлэхийг хүсдэг тул LOOPIN танд тогтмол гүйлтийн бүлгэм болон гүйлтийн дараах кофе уулзалтыг санал болгож байна.",
  },
  "Уулын алхалт": {
    communityIds: ["code-camp", "english-circle", "design-lab", "finance-club", "weekend-hike"],
    insight:
      "Та сургалт, хөгжил, шинэ мэдлэг эзэмшихэд сонирхолтой тул LOOPIN-ийн Сургалт болон Көүч хэсгийн хамгийн тохирох community, event-үүдийг санал болгож байна.",
  },
  "Кофе уулзалт": {
    communityIds: ["coffee-talk", "morning-run"],
    insight:
      "Та тайван яриа, дулаан уулзалтыг сонирхдог тул кофе уулзалт болон гүйлтийн дараах кофе уулзалтууд танд хамгийн ойр байна.",
  },
  Бүжиг: {
    communityIds: ["coffee-talk", "morning-run"],
    insight:
      "Та хөдөлгөөнтэй, нээлттэй орчин хүсэж байгаа тул танилцах уулзалт, бүжгийн өнгө аястай арга хэмжээнүүд танд илүү тохирно.",
  },
  "Хэлний клуб": {
    communityIds: ["coffee-talk"],
    insight:
      "Та яриа, танилцах форматыг сонирхож байгаа тул харилцан ярианд төвлөрсөн бүлгэмүүд танд хамгийн тохиромжтой.",
  },
  Стартап: {
    communityIds: ["coffee-talk"],
    insight:
      "Та шинэ хүмүүстэй танилцаж, санаа солилцох сонирхолтой тул ярилцлага төвтэй уулзалтуудыг LOOPIN түрүүлж санал болгож байна.",
  },
  Фитнес: {
    communityIds: ["morning-run", "weekend-hike"],
    insight:
      "Та хөдөлгөөнтэй хэв маяг хайж байгаа тул өглөөний гүйлт болон амралтын өдрийн алхалтын хослол танд сайн таарна.",
  },
  "Сайн дурын ажил": {
    communityIds: ["coffee-talk", "weekend-hike"],
    insight:
      "Та утга учиртай холбоо, хамтын оролцоог эрхэмлэдэг тул хамтын оролцоотой бүлгийн үйл ажиллагаанууд танд илүү тохиромжтой.",
  },
  Теннис: {
    communityIds: ["sunset-tennis"],
    insight:
      "Та техник, хэмнэл, 1:1 болон doubles тоглолтын уур амьсгалыг сонирхож байгаа тул теннисний бүлгэм танд илүү тохирно.",
  },
  Мото: {
    communityIds: ["night-riders"],
    insight:
      "Та route, speed, rider culture сонирхдог тул аюулгүй зохион байгуулалттай moto ride community танд хамгийн тохиромжтой.",
  },
  "CS:GO": {
    communityIds: ["gg-arena"],
    insight:
      "Та scrim, rank push, LAN орчин сонирхдог тул CS squad, mini tournament, VOD review-тэй gaming бүлгэм танд яг таарна.",
  },
  "Сагсан бөмбөг": {
    communityIds: ["hoops-hub"],
    insight:
      "Та хурдтай багийн спорт сонирхдог тул open run, full-court match, shooting drill бүхий basketball community танд тохирно.",
  },
  Волейбол: {
    communityIds: ["volley-vibe"],
    insight:
      "Та coordination, багийн уур амьсгалтай спорт хүсэж байвал mixed team volleyball event-үүд танд хамгийн ойр сонголт болно.",
  },
  Хөлбөмбөг: {
    communityIds: ["football-fridays"],
    insight:
      "Та багаар тоглож, тогтмол match day-тэй байхыг хүсэж байвал football community болон 7v7 тоглолтууд танд илүү тохирно.",
  },
  Скүтер: {
    communityIds: ["scooter-sunday"],
    insight:
      "Та хот дотор тайван ride, photo stop, cafe collab төрлийн уулзалтыг сонирхдог тул scooter бүлгэм танд сайн таарна.",
  },
};

// Circadian rhythm slots — биологийн цагт тохируулсан
const questions: Record<string, string[]> = {
  // 00–04: шөнийн сэрүүн хүмүүс
  lateNight: [
    "UB унтаагүй л байна 🌃",
    "Шөнийн planning session уу? 👀",
    "Хамгийн гоё ideas шөнө л төрдөг 😌",
    "Tonight's memory loading…",
  ],
  // 05–07: эрт босогчид
  earlyMorning: [
    "Хот сэрэхийн өмнө чи сэрлээ 🌅",
    "Өглөөний эхний move чинь юу вэ?",
    "Early bird energy ✨ Өнөөдөр яах вэ?",
  ],
  // 08–11: идэвхтэй өглөө
  morning: [
    "Өнөөдрийн main character нь чи шүү ✨",
    "Coffee уу, concert уу? 👀",
    "Хот аль хэдийн сэрчихсэн 😌",
    "Шинэ дурсамж unlock хийх үү?",
  ],
  // 12–13: үдийн завсарлага
  lunchtime: [
    "Үдийн завсарлага хаана өнгөрөөх вэ? 🍜",
    "Lunch break-аа adventure болго 👀",
    "Хагас өдөр өнгөрлөө — үлдсэнийг нь glow up хийх үү?",
  ],
  // 14–17: үдэс, ядаргааны цаг
  afternoon: [
    "Ажил/хичээлээ survival хийчихэв үү 😭",
    "Өнөөдрийн stress-ээ хаана үлдээх вэ?",
    "Spontaneous plan хийх үү?",
    "Найзуудтайгаа нийлчихмээр санагдахгүй байна уу?",
    "3pm slump-аас гарах plan байна уу? 👀",
  ],
  // 18–20: орой эхэлж байна
  evening: [
    "Орой аль хэдийн эхэллээ — яахын? 🌆",
    "Энэ орой гэртээ байхад арай эрт байна 😌",
    "Хаана хамгийн гоё vibe байгааг харъя 👀",
    "Найзууд чинь хаа нэгтээ gather хийж байна 👀",
  ],
  // 21–23: шөнийн prime time
  night: [
    "Шөнө бол хотны prime time ✨",
    "Хамгийн гоё stories орой л бүтдэг 😌",
    "Reel-worthy орой хайж байна уу? 🎥",
    "Энэ оройг хоосон өнгөрөөхгүй биз?",
    "One more event? 😭",
  ],
  // Баасан орой — weekend тэмүүлэл эхэлсэн
  fridayNight: [
    "Баасан гарагийг гэртээ өнгөрөөхгүй биз дээ 😭",
    "Weekend officially started ✨",
    "Outfit-аа сонго, үлдсэнийг нь бид олъё 😌",
    "Чиний vibe-д таарах plan ready ✨",
  ],
  // Бямба/Ням өдөр өглөө
  weekendMorning: [
    "Weekend өглөөг ийм дэмий өнгөрөөх үү? 😌",
    "Энэ weekend cinematic байг 🎬",
    "Slow morning уу, гадагш уу? 👀",
    "Чиний next memory эндээс эхэлж магадгүй 👀",
  ],
  // Бямба/Ням үдэс-орой
  weekendEvening: [
    "Чамд таалагдах эвент олчихлоо 👀",
    "Чиний energy-д match хийх газар байна 🔥",
    "Шинэ favorite spot чинь байж магадгүй 👀",
    "Чам шиг хүмүүст яг таалагдсан эвент 💜",
    "Чиний playlist шиг vibe-тай газар олдлоо 🎧",
  ],
};

function getTimeBasedQuestion(): string {
  const now = new Date();
  const hour = now.getHours();
  const day = now.getDay(); // 0=Sun,1=Mon…5=Fri,6=Sat

  let slot: string;
  if (day === 5 && hour >= 18) {
    slot = "fridayNight";
  } else if ((day === 6 || day === 0) && hour < 13) {
    slot = "weekendMorning";
  } else if ((day === 6 || day === 0) && hour >= 13) {
    slot = "weekendEvening";
  } else if (hour >= 0 && hour < 5) {
    slot = "lateNight";
  } else if (hour < 8) {
    slot = "earlyMorning";
  } else if (hour < 12) {
    slot = "morning";
  } else if (hour < 14) {
    slot = "lunchtime";
  } else if (hour < 18) {
    slot = "afternoon";
  } else if (hour < 21) {
    slot = "evening";
  } else {
    slot = "night";
  }

  const pool = questions[slot];
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const [selectedInterest, setSelectedInterest] = useState(ALL_INTEREST);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [timeQuestion] = useState(getTimeBasedQuestion);
  const currentCollection = interestCollections[selectedInterest];
  const filteredCommunities = currentCollection
    ? communities.filter((community) =>
        currentCollection.communityIds.includes(community.id),
      )
    : communities;
  const filteredEvents = currentCollection
    ? events.filter((event) =>
        currentCollection.communityIds.includes(event.communityId),
      )
    : events;

  const renderCarouselCommunityCard = (
    community: (typeof communities)[number],
  ) => (
    <Pressable
      key={community.id}
      style={styles.trendingCard}
      onPress={() => router.push(`/community/${community.id}`)}
    >
      <HeroImage source={community.coverImage} style={styles.trendingCover} />
      <LinearGradient
        colors={["rgba(7,7,14,0.02)", "rgba(7,7,14,0.26)", "rgba(7,7,14,0.92)"]}
        locations={[0.12, 0.48, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.trendingOverlay}
      />
      <View style={styles.trendingContent}>
        <Text style={styles.trendingTitle}>{community.name}</Text>
        <View style={styles.trendingMetaRow}>
          <Ionicons name="people" size={14} color="rgba(255,255,255,0.96)" />
          <Text style={styles.trendingMetaText}>{community.members}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <LinearGradient
      colors={["#17122d", "#100d20"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screenBackground}
    >
      <SafeAreaView edges={["left", "right"]} style={styles.container}>
        <ScrollView
          contentInsetAdjustmentBehavior="never"
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <LinearGradient
            colors={["#6e2cff", "#5621bb", "#2b184f", "#141626"]}
            locations={[0, 0.24, 0.62, 1]}
            start={{ x: 0.02, y: 0.02 }}
            end={{ x: 1, y: 1 }}
            style={[styles.headerCard, { paddingTop: insets.top + 6 }]}
          >
            <View style={styles.headerGlowPrimary} />
            <View style={styles.headerGlowSecondary} />
            <View style={styles.headerGlowTertiary} />
            <View style={styles.headerTopRow}>
              <View style={styles.locationPill}>
                <Ionicons
                  name="location-sharp"
                  size={14}
                  color="rgba(255,255,255,0.9)"
                />
                <Text style={styles.locationText}>Улаанбаатар</Text>
              </View>
              <View style={styles.headerActionIcons}>
                <Pressable style={styles.topOutlineButton}>
                  <Ionicons
                    name="notifications-outline"
                    size={18}
                    color={palette.surface}
                  />
                </Pressable>
                <Pressable
                  style={styles.headerUtilityButton}
                  onPress={() => router.push("/(tabs)/profile")}
                >
                  <Ionicons
                    name="person-circle-outline"
                    size={22}
                    color={palette.surface}
                  />
                </Pressable>
              </View>
            </View>

            <Text style={styles.greeting}>Сайн уу, Ану! 👋</Text>
            <Text style={styles.question}>{timeQuestion}</Text>

            <View style={styles.headerStatusRow}>
              <Text style={styles.nearbyText}>
                Ойр хавьд {filteredEvents.length} эвент идэвхтэй байна
              </Text>
            </View>

            <View style={styles.searchBox}>
              <Ionicons
                name="search-outline"
                size={18}
                color="rgba(255,255,255,0.7)"
              />
              <TextInput
                editable={false}
                placeholder="Хайх..."
                placeholderTextColor="rgba(255,255,255,0.6)"
                style={styles.searchInput}
              />
              <Ionicons
                name="search-outline"
                size={18}
                color="rgba(255,255,255,0.7)"
              />
            </View>

            <View style={styles.quickCategoryRow}>
              {quickCategories.map((category) => {
                const isActive = selectedInterest === category.key;

                return (
                  <Pressable
                    key={category.key}
                    onPress={() => setSelectedInterest(category.key)}
                    style={styles.quickCategory}
                  >
                    <LinearGradient
                      style={[
                        styles.quickCategoryIconWrap,
                        { shadowColor: category.glowColor },
                        isActive && styles.quickCategoryIconWrapActive,
                      ]}
                      colors={category.tileColors}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                    >
                      <View style={styles.quickCategoryIconInner}>
                        <category.Icon
                          size={20}
                          strokeWidth={2.4}
                          color={category.iconColor}
                        />
                      </View>
                    </LinearGradient>
                    <Text
                      numberOfLines={2}
                      style={[
                        styles.quickCategoryLabel,
                        isActive && styles.quickCategoryLabelActive,
                      ]}
                    >
                      {category.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </LinearGradient>

          {selectedInterest === ALL_INTEREST ? (
            <>
              <LinearGradient
                colors={["#17122d", "#100d20"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.moodSection}
              >
                <View style={styles.moodSectionGlowPrimary} />
                <View style={styles.moodSectionGlowSecondary} />
                <View style={styles.moodHeader}>
                  <Text style={styles.moodTitle}>Өнөөдрийн чиний mood?</Text>
                  <Pressable style={styles.moodAiButton}>
                    <Text style={styles.moodAiText}>AI ✦</Text>
                  </Pressable>
                </View>
                <View style={styles.moodGrid}>
                  {moodOptions.map((mood) => {
                    const isActive = selectedMood === mood.key;
                    return (
                      <Pressable
                        key={mood.key}
                        onPress={() => setSelectedMood(isActive ? null : mood.key)}
                        style={styles.moodChipPressable}
                      >
                        <LinearGradient
                          colors={mood.colors}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={[
                            styles.moodChip,
                            {
                              borderColor: mood.borderColor,
                              shadowColor: mood.glowColor,
                            },
                            isActive && styles.moodChipActive,
                          ]}
                        >
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.moodLabel,
                              mood.compactLabel && styles.moodLabelCompact,
                              isActive && styles.moodLabelActive,
                            ]}
                          >
                            {mood.label}
                          </Text>
                          <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                        </LinearGradient>
                      </Pressable>
                    );
                  })}
                </View>
              </LinearGradient>

              <SectionHeader
                title="🔥 Trending Loops"
                actionLabel="Бүгдийг харах"
                titleColor="#f7f3ff"
                actionColor="#b69bff"
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.featuredList}
                snapToInterval={TRENDING_CARD_WIDTH + spacing.md}
                decelerationRate="fast"
              >
                {filteredCommunities.map(renderCarouselCommunityCard)}
              </ScrollView>

              <SectionHeader
                title="Түгээмэл бүлгэмүүд"
                actionLabel="Бүгдийг үзэх"
                titleColor="#f7f3ff"
                actionColor="#b69bff"
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.featuredList}
                snapToInterval={TRENDING_CARD_WIDTH + spacing.md}
                decelerationRate="fast"
              >
                {filteredCommunities.map(renderCarouselCommunityCard)}
              </ScrollView>

              <SectionHeader
                title="Ойрын арга хэмжээнүүд"
                actionLabel="Бүгдийг үзэх"
                titleColor="#f7f3ff"
                actionColor="#b69bff"
              />
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}

              <View style={styles.insightCard}>
                <Text style={styles.insightTitle}>AI тохирох санал</Text>
                <Text style={styles.insightBody}>{currentCollection?.insight}</Text>
              </View>
            </>
          ) : selectedInterest === "Уулын алхалт" ? (
            <CategoryHorizontalView
              categoryLabel={
                quickCategories.find((c) => c.key === selectedInterest)?.label ?? selectedInterest
              }
              communities={filteredCommunities}
              events={filteredEvents}
            />
          ) : (
            <CategoryEventsView
              categoryLabel={
                quickCategories.find((c) => c.key === selectedInterest)?.label ?? selectedInterest
              }
              events={filteredEvents}
            />
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: 0,
    paddingBottom: 120,
  },
  headerCard: {
    marginTop: -4,
    marginBottom: spacing.lg,
    marginHorizontal: -spacing.lg,
    padding: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 28,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
    shadowColor: "#281042",
    shadowOpacity: 0.36,
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 34,
    elevation: 8,
    overflow: "hidden",
  },
  headerGlowPrimary: {
    position: "absolute",
    top: 48,
    left: 98,
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: "rgba(255,90,160,0.48)",
  },
  headerGlowSecondary: {
    position: "absolute",
    top: -60,
    left: -20,
    width: 200,
    height: 200,
    borderRadius: 999,
    backgroundColor: "rgba(118,73,255,0.24)",
  },
  headerGlowTertiary: {
    position: "absolute",
    top: -30,
    right: -70,
    width: 250,
    height: 320,
    borderRadius: 999,
    backgroundColor: "rgba(12,15,29,0.5)",
  },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  miniAccentButton: {
    width: 28,
    height: 28,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  locationPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  locationText: {
    fontSize: 13,
    fontWeight: "700",
    color: palette.surface,
  },
  headerUtilityButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerActionIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  topOutlineButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  greeting: {
    marginTop: spacing.md,
    fontSize: 31,
    lineHeight: 35,
    fontWeight: "900",
    color: palette.surface,
  },
  question: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "700",
    color: "rgba(255,255,255,0.88)",
  },
  headerStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: spacing.sm,
  },
  livePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(18,18,18,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#8CFF98",
  },
  liveText: {
    fontSize: 12,
    fontWeight: "800",
    color: palette.surface,
    textTransform: "uppercase",
  },
  nearbyText: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.88)",
  },
  searchBox: {
    marginTop: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 18,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
  },
  searchInput: {
    flex: 1,
    color: palette.surface,
  },
  quickCategoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
    marginTop: spacing.lg + 2,
  },
  quickCategory: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 2,
  },
  quickCategoryIconWrap: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  quickCategoryIconInner: {
    width: "100%",
    height: "100%",
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  quickCategoryIconWrapActive: {
    borderColor: "rgba(255,255,255,0.3)",
    transform: [{ translateY: -2 }],
    shadowOpacity: 0.46,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  quickCategoryLabel: {
    marginTop: 10,
    fontSize: 10.5,
    lineHeight: 13,
    fontWeight: "800",
    textAlign: "center",
    color: "rgba(255,255,255,0.88)",
  },
  quickCategoryLabelActive: {
    color: "#ffffff",
  },
  chips: {
    paddingBottom: spacing.sm,
  },
  chip: {
    marginRight: spacing.sm,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: palette.border,
  },
  chipActive: {
    backgroundColor: palette.accentSoft,
    borderColor: palette.accentSoftStrong,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: palette.textMuted,
  },
  chipTextActive: {
    color: palette.accent,
  },
  featuredList: {
    paddingRight: spacing.lg,
    paddingBottom: spacing.xl,
  },
  trendingCard: {
    width: TRENDING_CARD_WIDTH,
    height: TRENDING_CARD_HEIGHT,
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
  trendingCover: {
    width: "100%",
    height: "100%",
  },
  trendingOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  trendingContent: {
    position: "absolute",
    right: 16,
    bottom: 16,
    left: 16,
  },
  trendingTitle: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "800",
    color: "#ffffff",
  },
  trendingMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
  },
  trendingMetaText: {
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(255,255,255,0.96)",
  },
  horizontalList: {
    paddingBottom: spacing.lg,
  },
  insightCard: {
    marginTop: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: palette.surface,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: palette.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
  },
  insightTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: palette.accent,
  },
  insightBody: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 22,
    color: palette.textMuted,
  },
  moodSection: {
    marginBottom: spacing.lg,
    borderRadius: 24,
    padding: MOOD_SECTION_PADDING,
    borderWidth: 0,
    borderColor: "rgba(255,255,255,0.06)",
    shadowColor: "#090612",
    shadowOpacity: 0.32,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 14 },
    overflow: "hidden",
  },
  moodSectionGlowPrimary: {
    position: "absolute",
    top: -26,
    right: 40,
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: "rgba(163, 81, 255, 0.18)",
  },
  moodSectionGlowSecondary: {
    position: "absolute",
    bottom: -34,
    left: 26,
    width: 132,
    height: 132,
    borderRadius: 999,
    backgroundColor: "rgba(71, 55, 136, 0.2)",
  },
  moodHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  moodTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#f7f3ff",
  },
  moodAiButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  moodAiText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#d998ff",
  },
  moodGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: MOOD_GRID_GAP,
  },
  moodChipPressable: {
    width: "48.8%",
  },
  moodChip: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    minHeight: 42,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    shadowOpacity: 0.2,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  moodChipActive: {
    transform: [{ translateY: -1 }],
    shadowOpacity: 0.34,
  },
  moodEmoji: {
    width: MOOD_EMOJI_WIDTH,
    fontSize: 12,
    textAlign: "right",
  },
  moodLabel: {
    flex: 1,
    paddingRight: 4,
    fontSize: 12,
    fontWeight: "700",
    color: "#f7f2ff",
  },
  moodLabelCompact: {
    fontSize: 12,
  },
  moodLabelActive: {
    color: "#ffffff",
  },
  eventSwipeList: {
    paddingRight: spacing.lg,
    paddingBottom: spacing.xl,
  },
  eventSwipeCard: {
    width: EVENT_SWIPE_CARD_WIDTH,
    height: EVENT_SWIPE_CARD_WIDTH * 1.38,
    marginRight: spacing.md,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "rgba(19,16,34,0.96)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    shadowColor: "#05050b",
    shadowOpacity: 0.32,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
  },
  eventSwipeCover: {
    width: "100%",
    height: "100%",
  },
  eventSwipeDateBadge: {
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
  eventSwipeDateText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#ffffff",
  },
  eventSwipeContent: {
    position: "absolute",
    bottom: 16,
    left: 14,
    right: 14,
    gap: 6,
  },
  eventSwipeTitle: {
    fontSize: 15,
    fontWeight: "800",
    lineHeight: 20,
    color: "#f7f3ff",
    marginBottom: 4,
  },
  eventSwipeMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  eventSwipeMetaText: {
    fontSize: 11,
    fontWeight: "600",
    color: "rgba(247,243,255,0.82)",
    flex: 1,
  },
});
