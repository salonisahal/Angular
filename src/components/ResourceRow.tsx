import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ResourceItem } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface ResourceRowProps {
  item: ResourceItem;
  onPress: () => void;
}

export function ResourceRow({ item, onPress }: ResourceRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${item.title}`}
      onPress={onPress}
      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
      style={({ pressed }) => [styles.row, pressed && Platform.OS === 'ios' && styles.iosPressed]}
    >
      <View style={styles.iconWrap} pointerEvents="none">
        <MaterialIcons name="article" size={s(5)} color={colors.primary} />
      </View>
      <View style={styles.content} pointerEvents="none">
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.meta}>{item.category} • {item.readTime}</Text>
      </View>
      <MaterialIcons name="chevron-right" size={s(6)} color={colors.textDisabled} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: s(18), flexDirection: 'row', alignItems: 'center', gap: s(3), padding: s(4), backgroundColor: colors.card, borderRadius: s(3) },
  iconWrap: { width: s(11), height: s(11), borderRadius: s(3), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.lightOrange },
  content: { flex: 1, gap: s(1) },
  title: { fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: 0.2, color: colors.textPrimary },
  meta: { fontFamily: 'Inter-Regular', fontSize: s(3), lineHeight: s(4), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  iosPressed: { opacity: 0.72 },
});
