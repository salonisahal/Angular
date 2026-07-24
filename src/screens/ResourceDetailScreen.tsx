import React from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { resources } from '../data/mockData';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

type ResourceRoute = RouteProp<RootStackParamList, 'ResourceDetail'>;

export default function ResourceDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<ResourceRoute>();
  const item = resources.find((resource) => resource.id === route.params.id) ?? resources[0];
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => navigation.goBack()} android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }} style={({ pressed }) => [styles.backButton, pressed && Platform.OS === 'ios' && styles.iosPressed]}>
          <MaterialIcons name="arrow-back" size={s(6)} color={colors.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Resource</Text>
        <View style={styles.trailing} />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.category}>{item.category} • {item.readTime}</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.body}>This mobile-first brief explains how teams can convert engagement signals into trusted growth workflows. Use the framework to align analytics, customer community, and automation rituals around measurable outcomes.</Text>
          <Text style={styles.body}>Circle keeps the experience fast and accessible while giving leaders a premium reporting layer that works naturally on Android, iOS, tablets, and web preview.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, ...(Platform.OS === 'web' ? { overflow: 'hidden' as const, maxHeight: '100vh' as any } : {}) },
  header: { height: s(16), paddingHorizontal: s(4), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.surface, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  backButton: { width: s(11), height: s(11), borderRadius: s(6), alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: -0.5, color: colors.textPrimary },
  trailing: { width: s(11), height: s(11) },
  scroll: { flex: 1 },
  content: { padding: s(4), paddingBottom: s(10) },
  card: { padding: s(5), borderRadius: s(4), backgroundColor: colors.card, gap: s(4), borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(2) }, shadowOpacity: 0.1, shadowRadius: s(3) }, android: { elevation: 4 }, default: {} }) },
  category: { fontFamily: 'Inter-Bold', fontSize: s(3), lineHeight: s(4), fontWeight: '700', letterSpacing: 1.2, color: colors.primary, textTransform: 'uppercase' },
  title: { fontFamily: 'Inter-Bold', fontSize: s(8), lineHeight: s(10), fontWeight: '700', letterSpacing: -0.5, color: colors.textPrimary },
  body: { fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  iosPressed: { opacity: 0.7 },
});
