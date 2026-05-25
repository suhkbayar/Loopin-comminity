import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { HeroImage } from "../components/hero-image";
import { palette, radius, spacing } from "../components/theme";

export default function OnboardingScreen() {
  return (
    <LinearGradient
      colors={["#f6f0ff", "#fff7fb", "#fff7ef"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.blobPrimary} />
      <View style={styles.blobSecondary} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.heroWrap}>
          <HeroImage
            source="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80"
            style={styles.hero}
          />
        </View>

        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>Өөрийн хүрээллээ ол</Text>
          <Text style={styles.body}>
            LOOPIN нь Улаанбаатарын идэвхтэй амьдралын хэв маягтай залуусыг өөрт
            нь тохирох бүлгэм, бодит уулзалт, тогтвортой зөв дадалтай холбоно.
          </Text>

          <View style={styles.metrics}>
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>30+</Text>
              <Text style={styles.metricLabel}>Идэвхтэй бүлгэм</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>100+</Text>
              <Text style={styles.metricLabel}>Сарын уулзалт</Text>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>4.9</Text>
              <Text style={styles.metricLabel}>Дундаж үнэлгээ</Text>
            </View>
          </View>

          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>

          <Pressable
            style={styles.button}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={styles.buttonText}>Танилцаж эхлэх</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  blobPrimary: {
    position: "absolute",
    top: 90,
    left: -40,
    width: 170,
    height: 170,
    borderRadius: 999,
    backgroundColor: "rgba(111, 76, 255, 0.16)",
  },
  blobSecondary: {
    position: "absolute",
    right: -30,
    bottom: 220,
    width: 190,
    height: 190,
    borderRadius: 999,
    backgroundColor: "rgba(255, 150, 114, 0.14)",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  heroWrap: {
    flex: 1,
    justifyContent: "center",
  },
  hero: {
    flex: 1,
    minHeight: 460,
    borderRadius: 36,
  },
  sheet: {
    marginTop: -32,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 18,
    backgroundColor: "rgba(255,255,255,0.88)",
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
    shadowColor: palette.shadow,
    shadowOpacity: 0.2,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 14 },
    elevation: 10,
  },
  handle: {
    alignSelf: "center",
    width: 62,
    height: 6,
    borderRadius: 999,
    backgroundColor: palette.border,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: "800",
    color: palette.text,
    textAlign: "center",
  },
  body: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 22,
    color: palette.textMuted,
    textAlign: "center",
  },
  metrics: {
    flexDirection: "row",
    gap: 8,
    marginTop: spacing.lg,
  },
  metricCard: {
    flex: 1,
    minHeight: 108,
    paddingHorizontal: 12,
    paddingVertical: 14,
    backgroundColor: palette.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: "800",
    color: palette.accent,
  },
  metricLabel: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 15,
    color: palette.textMuted,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.xs,
    marginTop: spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 99,
    backgroundColor: "#d8d3c9",
  },
  dotActive: {
    width: 28,
    backgroundColor: palette.accent,
  },
  button: {
    marginTop: spacing.lg,
    borderRadius: 999,
    backgroundColor: palette.accent,
    paddingVertical: 15,
    alignItems: "center",
    shadowColor: palette.accent,
    shadowOpacity: 0.32,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  buttonText: {
    color: palette.surface,
    fontSize: 15,
    fontWeight: "700",
  },
});
