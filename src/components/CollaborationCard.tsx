import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { CollaborationCard as CollaborationCardType } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface CollaborationCardProps {
  card: CollaborationCardType;
}

export function CollaborationCard({ card }: CollaborationCardProps) {
  const float = useSharedValue(0);
  React.useEffect(() => { float.value = withRepeat(withSequence(withTiming(-8, { duration: 1800 }), withTiming(0, { duration: 1800 })), -1, true); }, [float]);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ translateY: float.value }] }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <View style={styles.topRow}>
        <View style={styles.iconWrap}>
          <MaterialIcons name={card.icon as keyof typeof MaterialIcons.glyphMap} size={s(6)} color={colors.textInverse} />
        </View>
        <Text style={styles.stat}>{card.stat}</Text>
      </View>
      <Text style={styles.title}>{card.title}</Text>
      <Text style={styles.subtitle}>{card.subtitle}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { width: s(62), minHeight: s(42), marginRight: s(4), borderRadius: s(4), padding: s(4), backgroundColor: colors.secondaryBlack, ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(3) }, shadowOpacity: 0.16, shadowRadius: s(4) }, android: { elevation: 8 }, default: {} }) },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: s(6) },
  iconWrap: { width: s(12), height: s(12), borderRadius: s(3), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  stat: { fontFamily: 'Inter-Bold', fontSize: s(7), lineHeight: s(8), fontWeight: '700', letterSpacing: -0.5, color: colors.accent },
  title: { fontFamily: 'Inter-Bold', fontSize: s(5), lineHeight: s(6), fontWeight: '700', letterSpacing: -0.5, color: colors.textInverse },
  subtitle: { marginTop: s(2), fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.lightSilver },
});
