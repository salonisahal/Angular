import React from 'react';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderBar } from '../components/HeaderBar';
import { PremiumButton } from '../components/PremiumButton';
import { SectionTitle } from '../components/SectionTitle';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface FormState { name: string; email: string; company: string; message: string; }
type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = { name: '', email: '', company: '', message: '' };

export default function ContactScreen() {
  const navigation = useNavigation();
  const [form, setForm] = React.useState<FormState>(initialForm);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [success, setSuccess] = React.useState(false);
  const validate = () => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = 'Enter your name';
    if (!form.email.includes('@')) next.email = 'Enter a valid email';
    if (form.company.trim().length < 2) next.company = 'Enter your company';
    if (form.message.trim().length < 8) next.message = 'Tell us what you want to improve';
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = () => {
    if (validate()) setSuccess(true);
  };
  const reset = () => { setForm(initialForm); setErrors({}); setSuccess(false); };
  const update = (key: keyof FormState, value: string) => { setForm((current) => ({ ...current, [key]: value })); setSuccess(false); };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <HeaderBar title="Contact" onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : s(5)}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <SectionTitle eyebrow="Contact" title="Start your engagement upgrade" subtitle="Share a few details and our team will help map the fastest path to value." />
          {(['name', 'email', 'company', 'message'] as (keyof FormState)[]).map((key) => (
            <View style={styles.field} key={key}>
              <Text style={styles.label}>{key === 'message' ? 'Message' : key.charAt(0).toUpperCase() + key.slice(1)}</Text>
              <TextInput
                value={form[key]}
                onChangeText={(value) => update(key, value)}
                placeholder={key === 'message' ? 'How can Circle help?' : `Enter ${key}`}
                placeholderTextColor={colors.textDisabled}
                autoCapitalize={key === 'email' ? 'none' : 'words'}
                autoCorrect={false}
                returnKeyType={key === 'message' ? 'done' : 'next'}
                underlineColorAndroid="transparent"
                selectionColor={colors.primary}
                multiline={key === 'message'}
                style={[styles.input, key === 'message' && styles.messageInput, errors[key] ? styles.inputError : undefined]}
              />
              {errors[key] ? <Text style={styles.error}>{errors[key]}</Text> : null}
            </View>
          ))}
          {success ? <Text style={styles.success}>Thanks. Your request is ready for the Circle success team.</Text> : null}
          <View style={styles.actions}>
            <PremiumButton label="Submit Request" onPress={submit} />
            <Pressable accessibilityRole="button" accessibilityLabel="Reset form" onPress={reset} android_ripple={{ color: 'rgba(0,0,0,0.08)' }} style={({ pressed }) => [styles.resetButton, pressed && Platform.OS === 'ios' && styles.iosPressed]}>
              <Text style={styles.resetText}>Reset</Text>
            </Pressable>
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
  content: { padding: s(4), paddingBottom: s(10) },
  field: { marginBottom: s(4) },
  label: { marginBottom: s(2), fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: 0.2, color: colors.textPrimary },
  input: { minHeight: s(13), borderRadius: s(2), borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: s(4), paddingVertical: s(3), fontFamily: 'Inter-Regular', fontSize: s(4), lineHeight: s(6), fontWeight: '400', letterSpacing: 0.2, color: colors.textPrimary },
  messageInput: { minHeight: s(32), textAlignVertical: 'top' },
  inputError: { borderColor: colors.error },
  error: { marginTop: s(1), fontFamily: 'Inter-Regular', fontSize: s(3), lineHeight: s(4), fontWeight: '400', letterSpacing: 0.2, color: colors.error },
  success: { marginBottom: s(4), padding: s(3), borderRadius: s(2), backgroundColor: colors.lightYellow, fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(6), fontWeight: '600', letterSpacing: 0.2, color: colors.success },
  actions: { gap: s(3) },
  resetButton: { minHeight: s(12), borderRadius: s(2), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border },
  resetText: { fontFamily: 'Inter-SemiBold', fontSize: s(4), lineHeight: s(5), fontWeight: '600', letterSpacing: 0.2, color: colors.textPrimary },
  iosPressed: { opacity: 0.72 },
});
