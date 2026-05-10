import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { palette } from "./theme";

const TAB_META: Record<
  string,
  { label: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  index: { label: "Онцлох", icon: "compass" },
  map: { label: "Map", icon: "location-outline" },
  schedule: { label: "Хуанли", icon: "calendar-outline" },
  profile: { label: "Профайл", icon: "person-outline" },
};

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const visibleRoutes = state.routes.filter(
    (route) => route.name !== "_sitemap",
  );
  const leftRoutes = visibleRoutes.slice(0, 2);
  const rightRoutes = visibleRoutes.slice(2);

  const renderTab = (routeKey: string) => {
    const routeIndex = state.routes.findIndex(
      (route) => route.key === routeKey,
    );
    const route = state.routes[routeIndex];

    if (!route) {
      return null;
    }

    const isFocused = state.index === routeIndex;
    const meta = TAB_META[route.name] ?? {
      label: route.name,
      icon: "ellipse-outline" as const,
    };

    return (
      <Pressable
        key={route.key}
        onPress={() => navigation.navigate(route.name)}
        style={styles.tabButton}
      >
        <Ionicons
          name={meta.icon}
          size={18}
          color={isFocused ? palette.surface : "rgba(255,255,255,0.55)"}
        />
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
          {meta.label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 12) }]}
    >
      <View style={styles.shell}>
        <View style={styles.row}>
          <View style={styles.sideGroup}>
            {leftRoutes.map((route) => renderTab(route.key))}
          </View>

          <Pressable
            style={styles.centerWrap}
            onPress={() => router.push("/event/sunrise-sprint")}
          >
            <View style={styles.centerOuterRing}>
              <View style={styles.centerInner}>
                <Ionicons
                  name="scan-outline"
                  size={24}
                  color={palette.surface}
                />
              </View>
            </View>
          </Pressable>

          <View style={styles.sideGroup}>
            {rightRoutes.map((route) => renderTab(route.key))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
  },
  shell: {
    width: "88%",
    minWidth: 320,
    maxWidth: 420,
    backgroundColor: "#171717",
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 14 },
    elevation: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  sideGroup: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
  },
  tabButton: {
    minWidth: 62,
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "500",
    color: "rgba(255,255,255,0.58)",
  },
  tabLabelActive: {
    color: palette.surface,
  },
  centerWrap: {
    marginHorizontal: 10,
    marginTop: -28,
  },
  centerOuterRing: {
    width: 64,
    height: 64,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.12)",
    shadowColor: "#ff6f61",
    shadowOpacity: 0.38,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  centerInner: {
    width: 50,
    height: 50,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.accent,
    borderWidth: 2,
    borderColor: "#ffb5a4",
  },
});
