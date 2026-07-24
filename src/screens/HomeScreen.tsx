import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInUp, ZoomIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CollaborationCard } from '../components/CollaborationCard';
import { FeatureCard } from '../components/FeatureCard';
import { HeaderBar } from '../components/HeaderBar';
import { PremiumButton } from '../components/PremiumButton';
import { SectionTitle } from '../components/SectionTitle';
import { collaborationCards, features } from '../data/mockData';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const openMenu = () => navigation.dispatch(DrawerActions.openDrawer());

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar onMenuPress={openMenu} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn.duration(420)} style={styles.heroGlow} pointerEvents="none" />
        <Animated.View entering={FadeInUp.springify()} style={styles.hero}>
          <View style={styles.pill}>
            <MaterialIcons name="verified" size={s(4)} color={colors.primary} />
            <Text style={styles.pillText}>Premium engagement analytics</Text>
          </View>
          <Text style={styles.headline}>A powerful online engagement tool that's intuitive and simple to use.</Text>
          <Text style={styles.supporting}>With stellar one-click reports and unmatched support, see how Circle can make a difference in your business.</Text>
          <PremiumButton label="Get Started Free" onPress={() => navigation.navigate('Contact')} />
        </Animated.View>
        <Animated.View entering={ZoomIn.delay(180).springify()} style={styles.statsStrip}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>2.4M</Text>
            <Text style={styles.statLabel}>Reports</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>99.99%</Text>
            <Text style={styles.statLabel}>Uptime</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>18k</Text>
            <Text style={styles.statLabel}>Teams</Text>
          </View>
        </Animated.View>
        <SectionTitle eyebrow="Collaboration" title="Mobile-first teamwork cards" subtitle="Swipe through engagement workflows designed for modern SaaS operators." />
        <ScrollView horizontal directionalLockEnabled decelerationRate="fast" showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalContent}>
          {collaborationCards.map((card) => <CollaborationCard key={card.id} card={card} />)}
        </ScrollView>
        <SectionTitle eyebrow="Features" title="Everything your team needs" subtitle="Analytics, community, and automation in one trusted workspace." />
        <View style={styles.featureList}>{features.map((feature, index) => <FeatureCard key={feature.id} feature={feature} index={index} />)}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, ...(Platform.OS === 'web' ? { overflow: 'hidden' as const, maxHeight: '100vh' as any } : {}) },
  scroll: { flex: 1 },
  content: { padding: s(4), paddingBottom: s(10) },
  heroGlow: { position: 'absolute', top: s(8), right: s(4), width: s(36), height: s(36), borderRadius: s(18), backgroundColor: colors.lightOrange, opacity: 0.7 },
  hero: { gap: s(4), paddingVertical: s(6) },
  pill: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: s(2), paddingHorizontal: s(3), paddingVertical: s(2), borderRadius: s(8), backgroundColor: colors.lightYellow, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.secondaryYellow },
  pillText: { fontFamily: 'Inter-Bold', fontSize: s(3), lineHeight: s(4), fontWeight: '700', letterSpacing: 1.2, color: colors.secondaryBlack, textTransform: 'uppercase' },
  headline: { fontFamily: 'Inter-Bold', fontSize: s(10), lineHeight: s(12), fontWeight: '700', letterSpacing: -0.5, color: colors.textPrimary },
  supporting: { fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  statsStrip: { flexDirection: 'row', justifyContent: 'space-between', gap: s(2), padding: s(3), borderRadius: s(4), backgroundColor: colors.secondaryBlack, marginBottom: s(8), ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(2) }, shadowOpacity: 0.1, shadowRadius: s(3) }, android: { elevation: 4 }, default: {} }) },
  statItem: { flex: 1, alignItems: 'center', gap: s(1) },
  statValue: { fontFamily: 'Inter-Bold', fontSize: s(5), lineHeight: s(6), fontWeight: '700', letterSpacing: -0.5, color: colors.accent },
  statLabel: { fontFamily: 'Inter-Regular', fontSize: s(3), lineHeight: s(4), fontWeight: '400', letterSpacing: 0.2, color: colors.lightSilver },
  horizontalContent: { paddingVertical: s(2), paddingRight: s(4) },
  featureList: { gap: s(3) },
});
