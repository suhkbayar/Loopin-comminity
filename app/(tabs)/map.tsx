import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionHeader } from '../../components/section-header';
import { palette, radius, spacing } from '../../components/theme';

const nearbySpots = [
  { name: 'National Garden Park', note: 'Өглөөний гүйлтийн цугларах цэг', distance: '1.2 км' },
  { name: 'Downtown Roasters', note: 'Кофе уулзалтын байршил', distance: '2.1 км' },
  { name: 'Bogd Khan Base', note: 'Амралтын өдрийн алхалтын эхлэл', distance: '6.8 км' },
];

export default function MapScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>Ирц ба нэвтрэх код</Text>
        <Text style={styles.title}>QR Check-in</Text>

        <LinearGradient
          colors={['#f0e9ff', '#fff7fb']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.mapCard}
        >
          <View style={styles.mapPlaceholder}>
            <Ionicons name="qr-code" size={34} color={palette.accent} />
            <Text style={styles.mapText}>Энд event-ийн QR код болон check-in мэдээлэл харагдана</Text>
          </View>
        </LinearGradient>

        <SectionHeader title="Ойрын check-in цэгүүд" />
        {nearbySpots.map((spot) => (
          <View key={spot.name} style={styles.spotCard}>
            <View style={styles.spotIcon}>
              <Ionicons name="qr-code-outline" size={16} color={palette.accent} />
            </View>
            <View style={styles.spotBody}>
              <Text style={styles.spotName}>{spot.name}</Text>
              <Text style={styles.spotNote}>{spot.note}</Text>
            </View>
            <Text style={styles.spotDistance}>{spot.distance}</Text>
          </View>
        ))}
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
  eyebrow: {
    fontSize: 13,
    color: palette.textMuted,
  },
  title: {
    marginTop: 6,
    fontSize: 28,
    fontWeight: '800',
    color: palette.text,
  },
  mapCard: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    borderRadius: radius.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: palette.border,
  },
  mapPlaceholder: {
    height: 260,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  mapText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.textMuted,
  },
  spotCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  spotIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.accentSoft,
  },
  spotBody: {
    flex: 1,
  },
  spotName: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.text,
  },
  spotNote: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textMuted,
  },
  spotDistance: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.accent,
  },
});
