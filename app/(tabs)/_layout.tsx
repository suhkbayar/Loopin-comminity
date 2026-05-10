import { Tabs } from 'expo-router';

import { CustomTabBar } from '../../components/custom-tab-bar';
import { palette } from '../../components/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          backgroundColor: palette.background,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Нээх' }} />
      <Tabs.Screen name="map" options={{ title: 'QR' }} />
      <Tabs.Screen name="schedule" options={{ title: 'Хуанли' }} />
      <Tabs.Screen name="profile" options={{ title: 'Профайл' }} />
    </Tabs>
  );
}
