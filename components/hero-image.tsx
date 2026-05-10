import { Image } from 'expo-image';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type HeroImageProps = {
  source: string;
  style?: StyleProp<ViewStyle>;
};

export function HeroImage({ source, style }: HeroImageProps) {
  return (
    <View style={[styles.frame, style]}>
      <Image source={source} style={styles.image} contentFit="cover" transition={200} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
