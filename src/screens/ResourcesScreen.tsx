import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Platform, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar } from '../components/HeaderBar';
import { ResourceRow } from '../components/ResourceRow';
import { SectionTitle } from '../components/SectionTitle';
import { resources } from '../data/mockData';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function ResourcesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [items] = React.useState(resources);
  const [query, setQuery] = React.useState('');
  const filtered = items.filter((item) => `${item.title} ${item.category}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar title="Resources" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={filtered}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <SectionTitle eyebrow="Resources" title="Growth intelligence library" subtitle="Search tactical guides for engagement, reporting, and automation." />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search resources"
              placeholderTextColor={colors.textDisabled}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              underlineColorAndroid="transparent"
              selectionColor={colors.primary}
              style={styles.input}
            />
          </View>
        }
        renderItem={({ item }) => <ResourceRow item={item} onPress={() => navigation.navigate('ResourceDetail', { id: item.id })} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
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
  input: { minHeight: s(13), borderRadius: s(2), borderWidth: StyleSheet.hairlineWidth, borderColor: colors.primary, backgroundColor: colors.surface, paddingHorizontal: s(4), marginBottom: s(4), fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textPrimary },
  separator: { height: s(3) },
});
