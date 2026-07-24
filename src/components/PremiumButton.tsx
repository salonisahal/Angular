import React from 'react';
import { Platform, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface PremiumButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  style?: ViewStyle;
}

export function PremiumButton({ label, onPress, variant = 'primary', style }: PremiumButtonProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.96); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: false }}
      style={({ pressed }) => [styles.pressable, style, pressed && Platform.OS === 'ios' && styles.iosPressed]}
    >
      <Animated.View style={[styles.inner, styles[variant], animatedStyle]}>
        <Text style={[styles.label, variant === 'ghost' && styles.ghostLabel]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: { minHeight: s(12), borderRadius: s(2), flexDirection: 'row' },
  inner: { minHeight: s(12), borderRadius: s(2), paddingHorizontal: s(5), paddingVertical: s(3), alignItems: 'center', justifyContent: 'center', flex: 1 },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.secondaryBlack },
  ghost: { backgroundColor: colors.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border },
  label: { fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: 0.2, color: colors.textInverse },
  ghostLabel: { color: colors.textPrimary },
  iosPressed: { opacity: 0.72 },
});
