import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, spacing } from './theme';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onPress?: () => void;
  titleColor?: string;
  actionColor?: string;
};

export function SectionHeader({
  title,
  actionLabel,
  onPress,
  titleColor,
  actionColor,
}: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text style={[styles.title, titleColor ? { color: titleColor } : null]}>
        {title}
      </Text>
      {actionLabel ? (
        <Pressable onPress={onPress}>
          <Text style={[styles.action, actionColor ? { color: actionColor } : null]}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: palette.text,
  },
  action: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '700',
  },
});
