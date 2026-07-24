import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FeatureCard } from '../components/FeatureCard';
import { HeaderBar } from '../components/HeaderBar';
import { SectionTitle } from '../components/SectionTitle';
import { features } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function FeaturesScreen() {
  const navigation = useNavigation();
  const [items] = React.useState(features);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar title="Features" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={items}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<SectionTitle eyebrow="Capabilities" title="Built for measurable engagement" subtitle="Premium Material cards make complex analytics feel simple, fast, and trustworthy." />}
        renderItem={({ item, index }) => <FeatureCard feature={item} index={index} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListFooterComponent={<Text style={styles.footer}>Orange accents highlight the next best action while yellow surfaces keep insights warm and visible.</Text>}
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
  separator: { height: s(3) },
  footer: { marginTop: s(6), fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
});
