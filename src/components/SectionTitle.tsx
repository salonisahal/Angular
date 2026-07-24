import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: s(2), marginBottom: s(4) },
  eyebrow: { fontFamily: 'Inter-Bold', fontSize: s(3), lineHeight: s(4), fontWeight: '700', letterSpacing: 1.2, color: colors.primary, textTransform: 'uppercase' },
  title: { fontFamily: 'Inter-Bold', fontSize: s(7), lineHeight: s(8), fontWeight: '700', letterSpacing: -0.5, color: colors.textPrimary },
  subtitle: { fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
});
