import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar } from '../components/HeaderBar';
import { PremiumButton } from '../components/PremiumButton';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function LoginScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [message, setMessage] = React.useState('');
  const login = () => {
    setMessage(email.includes('@') && password.length >= 6 ? 'Secure login validated for preview.' : 'Use a valid email and at least 6 password characters.');
  };
  const forgot = () => setMessage('Password reset instructions are ready to send.');
  const google = () => setMessage('Google sign-in selected for Android authentication flow.');
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar title="Login" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : s(5)}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <View style={styles.lockWrap}>
              <MaterialIcons name="lock" size={s(8)} color={colors.textInverse} />
            </View>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Log in to your Circle workspace and continue building engagement momentum.</Text>
            <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={colors.textDisabled} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" returnKeyType="next" underlineColorAndroid="transparent" selectionColor={colors.primary} style={styles.input} />
            <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={colors.textDisabled} autoCapitalize="none" autoCorrect={false} secureTextEntry returnKeyType="done" underlineColorAndroid="transparent" selectionColor={colors.primary} style={styles.input} />
            <Pressable accessibilityRole="button" accessibilityLabel="Forgot password" onPress={forgot} android_ripple={{ color: 'rgba(0,0,0,0.08)' }} style={({ pressed }) => [styles.forgotButton, pressed && Platform.OS === 'ios' && styles.iosPressed]}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </Pressable>
            <PremiumButton label="Login" onPress={login} />
            <Pressable accessibilityRole="button" accessibilityLabel="Continue with Google" onPress={google} android_ripple={{ color: 'rgba(0,0,0,0.08)' }} style={({ pressed }) => [styles.googleButton, pressed && Platform.OS === 'ios' && styles.iosPressed]}>
              <FontAwesome name="google" size={s(5)} color={colors.primary} />
              <Text style={styles.googleText}>Continue with Google</Text>
            </Pressable>
            {message ? <Text style={styles.message}>{message}</Text> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, ...(Platform.OS === 'web' ? { overflow: 'hidden' as const, maxHeight: '100vh' as any } : {}) },
  keyboard: { flex: 1 },
  scroll: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: s(4), paddingBottom: s(10) },
  card: { padding: s(5), borderRadius: s(4), backgroundColor: colors.card, gap: s(4), borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(3) }, shadowOpacity: 0.14, shadowRadius: s(4) }, android: { elevation: 8 }, default: {} }) },
  lockWrap: { width: s(16), height: s(16), borderRadius: s(8), alignSelf: 'center', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.secondaryBlack },
  title: { textAlign: 'center', fontFamily: 'Inter-Bold', fontSize: s(8), lineHeight: s(10), fontWeight: '700', letterSpacing: -0.5, color: colors.textPrimary },
  subtitle: { textAlign: 'center', fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  input: { minHeight: s(13), borderRadius: s(2), borderWidth: StyleSheet.hairlineWidth, borderColor: colors.primary, backgroundColor: colors.surface, paddingHorizontal: s(4), fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textPrimary },
  forgotButton: { alignSelf: 'flex-end', minHeight: s(8), justifyContent: 'center' },
  forgotText: { fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: 0.2, color: colors.primary },
  googleButton: { minHeight: s(12), borderRadius: s(2), borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: s(3), backgroundColor: colors.surface },
  googleText: { fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: 0.2, color: colors.textPrimary },
  message: { textAlign: 'center', fontFamily: 'Inter-Regular', fontSize: s(3), lineHeight: s(4), fontWeight: '400', letterSpacing: 0.2, color: colors.textSecondary },
  iosPressed: { opacity: 0.72 },
});
