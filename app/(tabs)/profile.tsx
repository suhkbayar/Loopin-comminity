import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { SectionHeader } from "../../components/section-header";
import { palette, radius, spacing } from "../../components/theme";
import { profile } from "../../data/demo";

type IconName = keyof typeof Ionicons.glyphMap;

const topActions: Array<{ label: string; icon: IconName }> = [
  { label: "Шилжүүлэх", icon: "swap-horizontal-outline" },
  { label: "Цэнэглэх", icon: "wallet-outline" },
  { label: "Нэхэмжлэх", icon: "receipt-outline" },
  { label: "Миний QR", icon: "qr-code-outline" },
];

const promoCards = [
  {
    id: "loop-pass",
    title: "LOOPIN\nPASS",
    subtitle: "Community access • VIP perks",
    date: "2026.05.24",
    cta: "Идэвхжүүлэх",
    colors: ["#2e39ff", "#6f4cff", "#ff7aa2"] as const,
  },
  {
    id: "date-night",
    title: "DATELY\nNIGHT",
    subtitle: "Private table • Priority match",
    date: "2026.05.30",
    cta: "Захиалах",
    colors: ["#6f4cff", "#925dff", "#ffb15e"] as const,
  },
];

const quickServices: Array<{
  label: string;
  icon: IconName;
  iconColor: string;
  iconBg: string;
}> = [
  {
    label: "Зээл",
    icon: "card-outline",
    iconColor: "#6f4cff",
    iconBg: "#efe9ff",
  },
  {
    label: "Umoney",
    icon: "train-outline",
    iconColor: "#ff7b54",
    iconBg: "#fff0ea",
  },
  {
    label: "Үнэт цаас",
    icon: "stats-chart-outline",
    iconColor: "#5e6d8a",
    iconBg: "#eef3fb",
  },
  {
    label: "Ticket.mn",
    icon: "ticket-outline",
    iconColor: "#f7a600",
    iconBg: "#fff7df",
  },
  {
    label: "Shoppy",
    icon: "bag-handle-outline",
    iconColor: "#8437d7",
    iconBg: "#f4e8ff",
  },
  {
    label: "Gift Card",
    icon: "game-controller-outline",
    iconColor: "#3758ff",
    iconBg: "#e8edff",
  },
  {
    label: "Төлбөр",
    icon: "business-outline",
    iconColor: "#2c73b8",
    iconBg: "#e7f2fd",
  },
  {
    label: "Roamy",
    icon: "navigate-circle-outline",
    iconColor: "#121212",
    iconBg: "#f0f0f0",
  },
];

const financeServices: Array<{
  label: string;
  icon: IconName;
  accent?: string;
}> = [
  { label: "Зээл", icon: "card-outline", accent: "Онцлох" },
  { label: "Үнэт цаас", icon: "bar-chart-outline" },
  { label: "Зээлийн лавлагаа", icon: "document-text-outline" },
  { label: "Даатгал", icon: "umbrella-outline" },
  { label: "Wechat хүлээн авах", icon: "chatbubble-ellipses-outline" },
  { label: "Alipay төлбөр", icon: "phone-portrait-outline" },
  { label: "Гадаад шилжүүлэг", icon: "globe-outline" },
  { label: "Ханш", icon: "cash-outline" },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <SafeAreaView edges={["left", "right"]} style={styles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={["#ff4b94", "#8f39ff", palette.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.hero, { paddingTop: insets.top + spacing.md }]}
        >
          <View style={styles.heroTopRow}>
            <View>
              <View style={styles.balanceRow}>
                <Ionicons
                  name="eye-outline"
                  size={22}
                  color={palette.surface}
                />
                <Text style={styles.balanceValue}>
                  {(profile.points * 10).toLocaleString()}₮
                </Text>
              </View>
              <Text style={styles.balanceHint}>LOOPIN Wallet balance</Text>
            </View>

            <View style={styles.heroActions}>
              <Pressable style={styles.topIconButton}>
                <Ionicons
                  name="search-outline"
                  size={20}
                  color={palette.surface}
                />
              </Pressable>
              <Pressable style={styles.topIconButton}>
                <Ionicons
                  name="notifications-outline"
                  size={20}
                  color={palette.surface}
                />
              </Pressable>
              <Pressable style={styles.avatarButton}>
                <Text style={styles.avatarText}>{initials}</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.topActionRow}>
            {topActions.map((item) => (
              <Pressable key={item.label} style={styles.topActionCard}>
                <Ionicons name={item.icon} size={20} color={palette.surface} />
                <Text style={styles.topActionLabel}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
        </LinearGradient>

        <View style={styles.sheet}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.promoRow}
          >
            {promoCards.map((card) => (
              <LinearGradient
                key={card.id}
                colors={card.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.promoCard}
              >
                <View style={styles.promoGlowA} />
                <View style={styles.promoGlowB} />
                <Text style={styles.promoTitle}>{card.title}</Text>
                <Text style={styles.promoSubtitle}>{card.subtitle}</Text>
                <View style={styles.promoFooter}>
                  <View style={styles.promoDateRow}>
                    <Ionicons
                      name="calendar-outline"
                      size={16}
                      color="rgba(255,255,255,0.88)"
                    />
                    <Text style={styles.promoDate}>{card.date}</Text>
                  </View>
                  <Pressable style={styles.promoButton}>
                    <Text style={styles.promoButtonText}>{card.cta}</Text>
                  </Pressable>
                </View>
              </LinearGradient>
            ))}
          </ScrollView>

          <View style={styles.dots}>
            <View style={styles.dot} />
            <View style={[styles.dot, styles.dotActive]} />
          </View>

          <View style={styles.quickGrid}>
            {quickServices.map((service) => (
              <Pressable key={service.label} style={styles.quickItem}>
                <View
                  style={[
                    styles.quickIconWrap,
                    { backgroundColor: service.iconBg },
                  ]}
                >
                  <Ionicons
                    name={service.icon}
                    size={22}
                    color={service.iconColor}
                  />
                </View>
                <Text style={styles.quickLabel}>{service.label}</Text>
              </Pressable>
            ))}
          </View>

          <SectionHeader title="Санхүүгийн үйлчилгээ" />
          <View style={styles.financeGrid}>
            {financeServices.map((service) => (
              <Pressable key={service.label} style={styles.financeItem}>
                <View style={styles.financeIconWrap}>
                  <Ionicons
                    name={service.icon}
                    size={24}
                    color={palette.text}
                  />
                  {service.accent ? (
                    <View style={styles.badgePill}>
                      <Text style={styles.badgePillText}>{service.accent}</Text>
                    </View>
                  ) : null}
                </View>
                <Text style={styles.financeLabel}>{service.label}</Text>
              </Pressable>
            ))}
          </View>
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
    paddingBottom: 120,
  },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 84,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  balanceValue: {
    fontSize: 24,
    fontWeight: "800",
    color: palette.surface,
  },
  balanceHint: {
    marginTop: 6,
    fontSize: 12,
    color: "rgba(255,255,255,0.78)",
  },
  heroActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  topIconButton: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarButton: {
    width: 42,
    height: 42,
    borderRadius: 999,
    backgroundColor: "rgba(18,18,18,0.88)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "800",
    color: palette.surface,
  },
  topActionRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  topActionCard: {
    flex: 1,
    minHeight: 96,
    paddingHorizontal: 10,
    paddingVertical: 14,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  topActionLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700",
    color: palette.surface,
    textAlign: "center",
  },
  sheet: {
    marginTop: -38,
    marginHorizontal: 0,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    backgroundColor: palette.surface,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
  },
  promoRow: {
    paddingRight: spacing.md,
  },
  promoCard: {
    width: 320,
    height: 190,
    marginRight: spacing.md,
    borderRadius: 28,
    padding: spacing.lg,
    overflow: "hidden",
  },
  promoGlowA: {
    position: "absolute",
    top: -18,
    right: -20,
    width: 140,
    height: 140,
    borderRadius: 999,
    backgroundColor: "rgba(255,184,0,0.82)",
  },
  promoGlowB: {
    position: "absolute",
    bottom: -34,
    right: 50,
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: "rgba(47,214,204,0.48)",
  },
  promoTitle: {
    maxWidth: 220,
    fontSize: 28,
    lineHeight: 31,
    fontWeight: "900",
    color: palette.surface,
  },
  promoSubtitle: {
    marginTop: spacing.sm,
    maxWidth: 210,
    fontSize: 13,
    lineHeight: 18,
    color: "rgba(255,255,255,0.84)",
  },
  promoFooter: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
  },
  promoDateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  promoDate: {
    fontSize: 14,
    fontWeight: "700",
    color: "rgba(255,255,255,0.92)",
  },
  promoButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#ff4f89",
  },
  promoButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: palette.surface,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: "#dddce8",
  },
  dotActive: {
    width: 28,
    backgroundColor: palette.dark,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: spacing.xl,
    marginBottom: spacing.xl,
  },
  quickItem: {
    width: "25%",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  quickIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: {
    marginTop: 10,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    color: palette.text,
    textAlign: "center",
  },
  financeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: spacing.xl,
    paddingTop: spacing.md,
  },
  financeItem: {
    width: "25%",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  financeIconWrap: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#f5f5fa",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badgePill: {
    position: "absolute",
    top: -8,
    right: -12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#ff4f89",
  },
  badgePillText: {
    fontSize: 10,
    fontWeight: "800",
    color: palette.surface,
  },
  financeLabel: {
    marginTop: 10,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    color: palette.text,
    textAlign: "center",
  },
});
