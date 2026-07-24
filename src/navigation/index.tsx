import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInLeft } from 'react-native-reanimated';
import CompanyScreen from '../screens/CompanyScreen';
import ContactScreen from '../screens/ContactScreen';
import FeaturesScreen from '../screens/FeaturesScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import NotFoundScreen from '../screens/NotFoundScreen';
import PricingScreen from '../screens/PricingScreen';
import ResourceDetailScreen from '../screens/ResourceDetailScreen';
import ResourcesScreen from '../screens/ResourcesScreen';
import TestimonialsScreen from '../screens/TestimonialsScreen';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export type RootStackParamList = {
  MainDrawer: undefined;
  Home: undefined;
  Features: undefined;
  Pricing: undefined;
  Testimonials: undefined;
  Resources: undefined;
  Company: undefined;
  Contact: undefined;
  Login: undefined;
  ResourceDetail: { id: string };
  NotFound: undefined;
};

type DrawerParamList = {
  Home: undefined;
  Features: undefined;
  Pricing: undefined;
  Testimonials: undefined;
  Resources: undefined;
  Company: undefined;
  Contact: undefined;
  Login: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator<DrawerParamList>();

function CustomDrawerContent(props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
      <Animated.View entering={FadeInLeft.springify()} style={styles.drawerHeader}>
        <View style={styles.drawerLogo}>
          <Text style={styles.drawerLogoText}>C</Text>
        </View>
        <Text style={styles.drawerTitle}>Circle</Text>
        <Text style={styles.drawerSubtitle}>Engagement intelligence</Text>
      </Animated.View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={({ route }) => ({
        headerShown: false,
        drawerType: 'front',
        overlayColor: 'rgba(17,17,17,0.32)',
        drawerStyle: styles.drawerStyle,
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.textSecondary,
        drawerActiveBackgroundColor: colors.lightYellow,
        drawerLabelStyle: styles.drawerLabel,
        sceneContainerStyle: styles.scene,
        drawerIcon: ({ color, size }) => {
          const names: Record<keyof DrawerParamList, keyof typeof MaterialIcons.glyphMap> = {
            Home: 'home',
            Features: 'auto-awesome',
            Pricing: 'paid',
            Testimonials: 'stars',
            Resources: 'article',
            Company: 'business',
            Contact: 'mail',
            Login: 'login',
          };
          return <MaterialIcons name={names[route.name as keyof DrawerParamList]} size={size} color={color} />;
        },
      })}
    >
      <Drawer.Screen name="Home" component={HomeScreen} options={{ drawerLabel: 'Home' }} />
      <Drawer.Screen name="Features" component={FeaturesScreen} />
      <Drawer.Screen name="Pricing" component={PricingScreen} />
      <Drawer.Screen name="Testimonials" component={TestimonialsScreen} />
      <Drawer.Screen name="Resources" component={ResourcesScreen} />
      <Drawer.Screen name="Company" component={CompanyScreen} />
      <Drawer.Screen name="Contact" component={ContactScreen} />
      <Drawer.Screen name="Login" component={LoginScreen} />
    </Drawer.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MainDrawer"
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: colors.surface,
          ...Platform.select({ android: { elevation: 4 }, ios: {}, default: {} }),
        },
        headerTitleStyle: {
          fontFamily: 'Inter-SemiBold',
          fontWeight: '600',
          fontSize: 17,
          color: colors.textPrimary,
        },
        headerTintColor: colors.primary,
        headerBackTitleVisible: false,
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
      <Stack.Screen name="ResourceDetail" component={ResourceDetailScreen} />
      <Stack.Screen name="NotFound" component={NotFoundScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContent: { flexGrow: 1, backgroundColor: colors.surface, paddingTop: s(4) },
  drawerHeader: { padding: s(5), marginBottom: s(2), borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  drawerLogo: { width: s(14), height: s(14), borderRadius: s(4), backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: s(3) },
  drawerLogoText: { fontFamily: 'Inter-Bold', fontSize: s(7), lineHeight: s(8), fontWeight: '700', color: colors.textInverse, letterSpacing: -0.5 },
  drawerTitle: { fontFamily: 'Inter-Bold', fontSize: s(7), lineHeight: s(8), fontWeight: '700', color: colors.textPrimary, letterSpacing: -0.5 },
  drawerSubtitle: { marginTop: s(1), fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', color: colors.textSecondary, letterSpacing: 0.2 },
  drawerStyle: { width: s(78), backgroundColor: colors.surface, borderTopRightRadius: s(5), borderBottomRightRadius: s(5), ...Platform.select({ android: { elevation: 8 }, ios: { shadowColor: colors.shadowColor, shadowOffset: { width: s(1), height: 0 }, shadowOpacity: 0.16, shadowRadius: s(4) }, default: {} }) },
  drawerLabel: { fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: 0.2 },
  scene: { backgroundColor: colors.background },
});
