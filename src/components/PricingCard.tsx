import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { PricingPlan } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { PremiumButton } from './PremiumButton';

interface PricingCardProps {
  plan: PricingPlan;
  onSelect: () => void;
}

export function PricingCard({ plan, onSelect }: PricingCardProps) {
  return (
    <View style={[styles.card, plan.highlighted && styles.highlighted]}>
      {plan.highlighted ? <Text style={styles.badge}>Most popular</Text> : null}
      <Text style={styles.name}>{plan.name}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{plan.price}</Text>
        <Text style={styles.cadence}>{plan.cadence}</Text>
      </View>
      <Text style={styles.description}>{plan.description}</Text>
      <View style={styles.featureList}>
        {plan.features.map((feature) => (
          <View style={styles.featureRow} key={`${plan.id}-${feature}`}>
            <MaterialIcons name="check-circle" size={s(5)} color={colors.primary} />
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>
      <PremiumButton label={plan.highlighted ? 'Start Professional' : 'Choose Plan'} onPress={onSelect} variant={plan.highlighted ? 'primary' : 'ghost'} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: s(4), borderRadius: s(3), backgroundColor: colors.card, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, gap: s(3), ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(2) }, shadowOpacity: 0.1, shadowRadius: s(3) }, android: { elevation: 4 }, default: {} }) },
  highlighted: { backgroundColor: colors.lightYellow, borderWidth: s(1) / s(4), borderColor: colors.primary },
  badge: { alignSelf: 'flex-start', paddingHorizontal: s(3), paddingVertical: s(1), borderRadius: s(6), backgroundColor: colors.primary, fontFamily: 'Inter-Bold', fontSize: s(3), lineHeight: s(4), fontWeight: '700', letterSpacing: 1.2, color: colors.textInverse, textTransform: 'uppercase' },
  name: { fontFamily: 'Inter-Bold', fontSize: s(5), lineHeight: s(6), fontWeight: '700', letterSpacing: -0.5, color: colors.textPrimary },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: s(2) },
  price: { fontFamily: 'Inter-Bold', fontSize: s(8), lineHeight: s(10), fontWeight: '700', letterSpacing: -0.5, color: colors.textPrimary },
  cadence: { fontFamily: 'Inter-Regular', fontSize: s(3), lineHeight: s(5), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary, marginBottom: s(1) },
  description: { fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  featureList: { gap: s(2) },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: s(2) },
  featureText: { flex: 1, fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textPrimary },
});
