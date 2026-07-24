import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar } from '../components/HeaderBar';
import { PricingCard } from '../components/PricingCard';
import { SectionTitle } from '../components/SectionTitle';
import { pricingPlans } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function PricingScreen() {
  const navigation = useNavigation();
  const [plans] = React.useState(pricingPlans);
  const [selectedPlan, setSelectedPlan] = React.useState('professional');
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar title="Pricing" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={plans}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<SectionTitle eyebrow="Pricing" title="Choose a plan that scales" subtitle="Start free, upgrade when your engagement programs need automation and executive reporting." />}
        renderItem={({ item }) => <PricingCard plan={item} onSelect={() => setSelectedPlan(item.id)} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListFooterComponent={<Text style={styles.footer}>Selected plan: {plans.find((plan) => plan.id === selectedPlan)?.name}</Text>}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, ...(Platform.OS === 'web' ? { overflow: 'hidden' as const, maxHeight: '100vh' as any } : {}) },
  list: { flex: 1 },
  content: { padding: s(4), paddingBottom: s(10) },
  separator: { height: s(4) },
  footer: { marginTop: s(4), textAlign: 'center', fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(6), fontWeight: '600', letterSpacing: 0.2, color: colors.primary },
});
