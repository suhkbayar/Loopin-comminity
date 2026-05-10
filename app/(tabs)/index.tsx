import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { CommunityCard } from "../../components/community-card";
import { EventCard } from "../../components/event-card";
import { SectionHeader } from "../../components/section-header";
import { palette, radius, spacing } from "../../components/theme";

const SCREEN_WIDTH = Dimensions.get("window").width;
const HERO_CARD_WIDTH = SCREEN_WIDTH - spacing.lg * 2;
import { communities, events, interests } from "../../data/demo";

const ALL_INTEREST = "Бүгд";
const interestOptions = [ALL_INTEREST, ...interests];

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
    communityIds: ["weekend-hike"],
    insight:
      "Та амралтын өдрөөр байгальд гарах сонирхолтой тул Богд уулын алхалт болон гадаах үйл ажиллагааны бүлгэм танд илүү тохирно.",
  },
  "Кофе уулзалт": {
    communityIds: ["coffee-talk", "morning-run"],
    insight:
      "Та тайван яриа, дулаан уулзалтыг сонирхдог тул кофе уулзалт болон гүйлтийн дараах кофе уулзалтууд танд хамгийн ойр байна.",
  },
  "Бүжиг": {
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

export default function DiscoverScreen() {
  const [selectedInterest, setSelectedInterest] = useState(ALL_INTEREST);
  const currentCollection = interestCollections[selectedInterest];
  const filteredCommunities = currentCollection
    ? communities.filter((community) =>
        currentCollection.communityIds.includes(community.id)
      )
    : communities;
  const filteredEvents = currentCollection
    ? events.filter((event) =>
        currentCollection.communityIds.includes(event.communityId)
      )
    : events;
  const featuredCommunity = filteredCommunities[0] ?? communities[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.locationLabel}>Үйл ажиллагаа хайх байршил</Text>
            <View style={styles.locationRow}>
              <Ionicons
                name="location-sharp"
                size={16}
                color={palette.accent}
              />
              <Text style={styles.locationValue}>Улаанбаатар</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable style={styles.iconButton}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color={palette.text}
              />
            </Pressable>
            <Pressable style={styles.iconButton}>
              <Ionicons name="options-outline" size={20} color={palette.text} />
            </Pressable>
          </View>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.search}>
            <Ionicons
              name="search-outline"
              size={18}
              color={palette.textMuted}
            />
            <TextInput
              editable={false}
              placeholder="Бүлгэм, зохион байгуулагч, үйл ажиллагаа хайх"
              placeholderTextColor={palette.textMuted}
              style={styles.input}
            />
          </View>
          <Pressable style={styles.filterButton}>
            <Ionicons name="funnel-outline" size={18} color={palette.surface} />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {interestOptions.map((interest) => {
            const isActive = selectedInterest === interest;

            return (
              <Pressable
                key={interest}
                onPress={() => setSelectedInterest(interest)}
                style={[styles.chip, isActive && styles.chipActive]}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {interest}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <SectionHeader title="Онцлох LOOP" actionLabel="Шилдэг сонголт" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredList}
          snapToInterval={HERO_CARD_WIDTH + spacing.md}
          decelerationRate="fast"
        >
          {filteredCommunities.map((community) => (
            <View key={community.id} style={styles.heroCard}>
              <CommunityCard community={community} compact />
            </View>
          ))}
        </ScrollView>

        <SectionHeader title="Түгээмэл бүлгэмүүд" actionLabel="Бүгдийг үзэх" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {filteredCommunities.map((community) => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </ScrollView>

        <SectionHeader
          title="Ойрын арга хэмжээнүүд"
          actionLabel="Бүгдийг үзэх"
        />
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}

        <View style={styles.insightCard}>
          <Text style={styles.insightTitle}>AI тохирох санал</Text>
          <Text style={styles.insightBody}>{currentCollection?.insight}</Text>
        </View>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  locationLabel: {
    fontSize: 12,
    color: palette.textMuted,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  locationValue: {
    fontSize: 21,
    fontWeight: "800",
    color: palette.text,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 999,
    backgroundColor: palette.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  search: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: palette.surface,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    color: palette.textMuted,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: palette.dark,
    alignItems: "center",
    justifyContent: "center",
  },
  chips: {
    paddingBottom: spacing.sm,
  },
  chip: {
    marginRight: spacing.sm,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: palette.surface,
  },
  chipActive: {
    backgroundColor: palette.accentSoft,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: palette.textMuted,
  },
  chipTextActive: {
    color: palette.accent,
  },
  heroCard: {
    width: HERO_CARD_WIDTH,
    marginRight: spacing.md,
    marginBottom: spacing.xl,
  },
  featuredList: {
    paddingRight: spacing.lg,
  },
  horizontalList: {
    paddingBottom: spacing.lg,
  },
  insightCard: {
    marginTop: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: "#1d2220",
    padding: spacing.lg,
  },
  insightTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: palette.surface,
  },
  insightBody: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 22,
    color: "#d9ddd9",
  },
});
