import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface HeaderBarProps {
  title?: string;
  onMenuPress: () => void;
}

export function HeaderBar({ title = 'Circle', onMenuPress }: HeaderBarProps) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open navigation menu"
        onPress={onMenuPress}
        hitSlop={{ top: s(2), bottom: s(2), left: s(2), right: s(2) }}
        android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }}
        style={({ pressed }) => [styles.iconButton, pressed && Platform.OS === 'ios' && styles.iosPressed]}
      >
        <MaterialIcons name="menu" size={s(6)} color={colors.textPrimary} />
      </Pressable>
      <View style={styles.logoWrap} pointerEvents="none">
        <View style={styles.logoMark}>
          <Text style={styles.logoLetter}>C</Text>
        </View>
        <Text style={styles.logoText}>{title}</Text>
      </View>
      <View style={styles.trailing} pointerEvents="none" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: s(16), paddingHorizontal: s(4), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.surface, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border, ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(1) }, shadowOpacity: 0.08, shadowRadius: s(2) }, android: { elevation: 4 }, default: {} }) },
  iconButton: { width: s(11), height: s(11), borderRadius: s(6), alignItems: 'center', justifyContent: 'center' },
  logoWrap: { flexDirection: 'row', alignItems: 'center', gap: s(2) },
  logoMark: { width: s(9), height: s(9), borderRadius: s(4), backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  logoLetter: { fontFamily: 'Inter-Bold', fontSize: s(5), lineHeight: s(6), fontWeight: '700', color: colors.textInverse, letterSpacing: -0.5 },
  logoText: { fontFamily: 'Inter-Bold', fontSize: s(5), lineHeight: s(6), fontWeight: '700', color: colors.textPrimary, letterSpacing: -0.5 },
  trailing: { width: s(11), height: s(11) },
  iosPressed: { opacity: 0.7 },
});
