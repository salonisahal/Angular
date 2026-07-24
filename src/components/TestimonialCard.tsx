import React from 'react';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Testimonial } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <MaterialIcons name="person" size={s(6)} color={colors.textInverse} />
        </View>
        <View style={styles.identity}>
          <Text style={styles.name}>{testimonial.name}</Text>
          <Text style={styles.company}>{testimonial.company}</Text>
        </View>
      </View>
      <View style={styles.stars}>
        {Array.from({ length: testimonial.rating }).map((_, index) => <FontAwesome key={`${testimonial.id}-${index}`} name="star" size={s(4)} color={colors.accent} />)}
      </View>
      <Text style={styles.review}>{testimonial.review}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: s(74), minHeight: s(58), marginRight: s(4), padding: s(4), borderRadius: s(4), backgroundColor: colors.card, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(2) }, shadowOpacity: 0.1, shadowRadius: s(3) }, android: { elevation: 4 }, default: {} }) },
  header: { flexDirection: 'row', alignItems: 'center', gap: s(3) },
  avatar: { width: s(12), height: s(12), borderRadius: s(6), backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  identity: { flex: 1 },
  name: { fontFamily: 'Inter-Bold', fontSize: s(4), lineHeight: s(5), fontWeight: '700', letterSpacing: 0.2, color: colors.textPrimary },
  company: { fontFamily: 'Inter-Regular', fontSize: s(3), lineHeight: s(4), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  stars: { flexDirection: 'row', gap: s(1), marginTop: s(4), marginBottom: s(3) },
  review: { fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textPrimary },
});
