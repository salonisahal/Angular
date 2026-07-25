import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { NativeScrollEvent, NativeSyntheticEvent, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar } from '../components/HeaderBar';
import { SectionTitle } from '../components/SectionTitle';
import { TestimonialCard } from '../components/TestimonialCard';
import { testimonials } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function TestimonialsScreen() {
  const navigation = useNavigation();
  const [active, setActive] = React.useState(0);
  const [items] = React.useState(testimonials);
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const page = Math.round(event.nativeEvent.contentOffset.x / s(78));
    setActive(Math.max(0, Math.min(page, items.length - 1)));
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar title="Stories" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <View style={styles.content}>
        <SectionTitle eyebrow="Testimonials" title="Trusted by modern teams" subtitle="Swipe through customer stories from SaaS, fintech, and analytics leaders." />
        <ScrollView style={styles.cardScroller} horizontal directionalLockEnabled decelerationRate="fast" showsHorizontalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={16} contentContainerStyle={styles.cards}>
          {items.map((item) => <TestimonialCard key={item.id} testimonial={item} />)}
        </ScrollView>
        <View style={styles.pagination}>
          {items.map((item, index) => <View key={item.id} style={[styles.dot, active === index && styles.activeDot]} />)}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, ...(Platform.OS === 'web' ? { overflow: 'hidden' as const, maxHeight: '100vh' as any } : {}) },
  content: { flex: 1, padding: s(4) },
  cardScroller: { flexGrow: 0 },
  cards: { paddingVertical: s(3), paddingRight: s(4) },
  pagination: { flexDirection: 'row', justifyContent: 'center', gap: s(2), marginTop: s(2), marginBottom: s(4) },
  dot: { width: s(2), height: s(2), borderRadius: s(1), backgroundColor: colors.border },
  activeDot: { width: s(6), backgroundColor: colors.primary },
});
