import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HeroImage } from '../../components/hero-image';
import { palette, radius, spacing } from '../../components/theme';
import { getEventById } from '../../data/demo';

type TicketCounterProps = {
  label: string;
  price: number;
  value: number;
  onChange: (next: number) => void;
};

function TicketCounter({ label, price, value, onChange }: TicketCounterProps) {
  return (
    <View style={styles.ticketRow}>
      <View>
        <Text style={styles.ticketLabel}>{label}</Text>
        <Text style={styles.ticketPrice}>{price.toLocaleString()}₮</Text>
      </View>
      <View style={styles.counter}>
        <Pressable style={styles.counterButton} onPress={() => onChange(Math.max(0, value - 1))}>
          <Ionicons name="remove" size={16} color={palette.text} />
        </Pressable>
        <Text style={styles.counterValue}>{value}</Text>
        <Pressable style={styles.counterButton} onPress={() => onChange(value + 1)}>
          <Ionicons name="add" size={16} color={palette.text} />
        </Pressable>
      </View>
    </View>
  );
}

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = getEventById(id);
  const [standardQty, setStandardQty] = useState(1);
  const [vipQty, setVipQty] = useState(0);

  if (!event) {
    return (
      <SafeAreaView style={styles.missingContainer}>
        <Text style={styles.missingText}>Арга хэмжээ олдсонгүй.</Text>
      </SafeAreaView>
    );
  }

  const total = standardQty * event.standardPrice + vipQty * event.vipPrice;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.navRow}>
          <Pressable style={styles.navButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color={palette.text} />
          </Pressable>
          <Text style={styles.navTitle}>Арга хэмжээний дэлгэрэнгүй</Text>
          <View style={styles.navActions}>
            <Pressable style={styles.navButton}>
              <Ionicons name="send-outline" size={18} color={palette.text} />
            </Pressable>
            <Pressable style={styles.navButton}>
              <Ionicons name="bookmark-outline" size={18} color={palette.text} />
            </Pressable>
          </View>
        </View>

        <HeroImage source={event.coverImage} style={styles.hero} />

        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.description}>{event.description}</Text>

        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={16} color={palette.textMuted} />
          <Text style={styles.metaText}>
            {event.dateLabel} • {event.timeLabel}
          </Text>
        </View>
        <Pressable style={styles.metaRow} onPress={() => Linking.openURL(event.mapLink)}>
          <Ionicons name="location-outline" size={16} color={palette.textMuted} />
          <Text style={[styles.metaText, styles.linkText]}>{event.location}</Text>
        </Pressable>
        <View style={styles.metaRow}>
          <Ionicons name="people-outline" size={16} color={palette.textMuted} />
          <Text style={styles.metaText}>
            {event.attendeeCount} хүн бүртгүүлсэн • {event.maxParticipants - event.attendeeCount} сул зай үлдсэн
          </Text>
        </View>

        <View style={styles.hostCard}>
          <View style={styles.hostAvatar}>
            <Text style={styles.hostInitials}>
              {event.hostName
                .split(' ')
                .map((part) => part[0])
                .join('')}
            </Text>
          </View>
          <View style={styles.hostBody}>
            <Text style={styles.hostName}>{event.hostName}</Text>
            <Text style={styles.hostRole}>{event.hostRole}</Text>
          </View>
          <Pressable style={styles.messageButton}>
            <Text style={styles.messageButtonText}>Мессеж</Text>
          </Pressable>
        </View>

        <TicketCounter label="Энгийн тасалбар" price={event.standardPrice} value={standardQty} onChange={setStandardQty} />
        <TicketCounter label="VIP тасалбар" price={event.vipPrice} value={vipQty} onChange={setVipQty} />

        <View style={styles.qrCard}>
          <Ionicons name="qr-code-outline" size={20} color={palette.accent} />
          <Text style={styles.qrText}>
            QR ирц баталгаажуулалт идэвхтэй байна. Ирц баталгаажсаны дараа оноо болон
            хамтрагч байгууллагын хөнгөлөлт нээгдэнэ.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.totalLabel}>Нийт дүн</Text>
          <Text style={styles.totalValue}>{total.toLocaleString()}₮</Text>
        </View>
        <Pressable style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Тасалбар авах</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  missingContainer: {
    flex: 1,
    backgroundColor: palette.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missingText: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: 120,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.text,
  },
  navActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  hero: {
    height: 240,
    borderRadius: radius.xl,
  },
  title: {
    marginTop: spacing.lg,
    fontSize: 28,
    fontWeight: '800',
    color: palette.text,
  },
  description: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 24,
    color: palette.textMuted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: spacing.md,
  },
  metaText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: palette.textMuted,
  },
  linkText: {
    color: palette.accent,
  },
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  hostAvatar: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: palette.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostInitials: {
    fontSize: 16,
    fontWeight: '800',
    color: palette.accent,
  },
  hostBody: {
    flex: 1,
  },
  hostName: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.text,
  },
  hostRole: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textMuted,
  },
  messageButton: {
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: palette.accentSoft,
  },
  messageButtonText: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  ticketRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  ticketLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.text,
  },
  ticketPrice: {
    marginTop: 4,
    fontSize: 13,
    color: palette.textMuted,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  counterButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.surface,
  },
  counterValue: {
    width: 16,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: palette.text,
  },
  qrCard: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  qrText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: palette.textMuted,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: 'rgba(248, 244, 255, 0.96)',
    borderTopWidth: 1,
    borderTopColor: palette.border,
  },
  totalLabel: {
    fontSize: 12,
    color: palette.textMuted,
  },
  totalValue: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '800',
    color: palette.text,
  },
  buyButton: {
    borderRadius: 999,
    backgroundColor: palette.accent,
    paddingHorizontal: 26,
    paddingVertical: 16,
  },
  buyButtonText: {
    color: palette.surface,
    fontSize: 14,
    fontWeight: '700',
  },
});
