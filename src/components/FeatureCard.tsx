import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Feature } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  return (
    <Animated.View entering={FadeInUp.delay(index * 80).springify()} style={styles.card}>
      <View style={styles.iconWrap}>
        <MaterialIcons name={feature.icon as keyof typeof MaterialIcons.glyphMap} size={s(7)} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{feature.title}</Text>
        <Text style={styles.description}>{feature.description}</Text>
        <Text style={styles.metric}>{feature.metric}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: s(3), padding: s(4), borderRadius: s(3), backgroundColor: colors.card, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(2) }, shadowOpacity: 0.1, shadowRadius: s(3) }, android: { elevation: 4 }, default: {} }) },
  iconWrap: { width: s(13), height: s(13), borderRadius: s(3), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.lightYellow },
  content: { flex: 1, gap: s(1) },
  title: { fontFamily: 'Inter-Bold', fontSize: s(5), lineHeight: s(6), fontWeight: '700', letterSpacing: -0.5, color: colors.textPrimary },
  description: { fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  metric: { fontFamily: 'Inter-SemiBold', fontSize: s(3), lineHeight: s(4), fontWeight: '600', letterSpacing: 1.2, color: colors.secondaryOrange, textTransform: 'uppercase' },
});
