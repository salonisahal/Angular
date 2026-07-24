import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar } from '../components/HeaderBar';
import { SectionTitle } from '../components/SectionTitle';
import { companyMetrics } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function CompanyScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar title="Company" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionTitle eyebrow="Company" title="Trustworthy engagement infrastructure" subtitle="Circle helps enterprise teams turn online conversations into measurable customer momentum." />
        <View style={styles.missionCard}>
          <Text style={styles.missionTitle}>Our mission</Text>
          <Text style={styles.missionText}>Make customer engagement intuitive, accountable, and simple enough for every team to use daily.</Text>
        </View>
        <View style={styles.metricsGrid}>
          {companyMetrics.map((metric) => (
            <View style={styles.metricCard} key={metric.id}>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <Text style={styles.metricLabel}>{metric.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, ...(Platform.OS === 'web' ? { overflow: 'hidden' as const, maxHeight: '100vh' as any } : {}) },
  scroll: { flex: 1 },
  content: { padding: s(4), paddingBottom: s(10) },
  missionCard: { padding: s(5), borderRadius: s(4), backgroundColor: colors.secondaryBlack, gap: s(3), marginBottom: s(4), ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(2) }, shadowOpacity: 0.1, shadowRadius: s(3) }, android: { elevation: 4 }, default: {} }) },
  missionTitle: { fontFamily: 'Inter-Bold', fontSize: s(6), lineHeight: s(7), fontWeight: '700', letterSpacing: -0.5, color: colors.accent },
  missionText: { fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.lightSilver },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: s(3) },
  metricCard: { width: '47%', padding: s(4), borderRadius: s(3), backgroundColor: colors.card, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border },
  metricValue: { fontFamily: 'Inter-Bold', fontSize: s(6), lineHeight: s(7), fontWeight: '700', letterSpacing: -0.5, color: colors.primary },
  metricLabel: { marginTop: s(1), fontFamily: 'Inter-Regular', fontSize: s(3), lineHeight: s(4), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
});
