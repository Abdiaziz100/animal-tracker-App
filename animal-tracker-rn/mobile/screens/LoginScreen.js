import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Alert,
  ActivityIndicator, StyleSheet, KeyboardAvoidingView,
  Platform, ScrollView, StatusBar
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

export default function LoginScreen({ navigation }) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const { login } = useAuth();
  const { expoPushToken } = useNotifications();

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert('Error', 'Please enter email and password'); return; }
    setLoading(true);
    const result = await login(email, password, expoPushToken);
    setLoading(false);
    if (!result.success) Alert.alert('Login Failed', result.error);
  };

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor="#15803d" />
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* Top green section */}
        <View style={s.top}>
          <Text style={s.emoji}>🐄</Text>
          <Text style={s.appName}>Livestock Tracker</Text>
          <Text style={s.tagline}>Smart GPS Tracking System</Text>
        </View>

        {/* White card */}
        <View style={s.card}>
          <Text style={s.welcome}>Welcome Back</Text>

          <Text style={s.label}>Email</Text>
          <TextInput
            style={s.input}
            placeholder="Enter your email"
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={s.label}>Password</Text>
          <TextInput
            style={s.input}
            placeholder="Enter your password"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={[s.btn, loading && s.btnDisabled]} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={s.btnText}>Login</Text>}
          </TouchableOpacity>

          <View style={s.row}>
            <Text style={s.gray}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={s.link}>Register</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container:  { flex: 1, backgroundColor: '#15803d' },
  scroll:     { flexGrow: 1 },
  top: {
    alignItems: 'center',
    paddingTop: 80,
    paddingBottom: 40,
    backgroundColor: '#15803d',
  },
  emoji:    { fontSize: 64 },
  appName:  { fontSize: 30, fontWeight: 'bold', color: 'white', marginTop: 12 },
  tagline:  { fontSize: 14, color: '#bbf7d0', marginTop: 6 },
  card: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 32,
    paddingTop: 36,
  },
  welcome:  { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 28 },
  label:    { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#111827',
    marginBottom: 18,
  },
  btn: {
    backgroundColor: '#15803d',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#15803d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  btnDisabled: { backgroundColor: '#9ca3af', elevation: 0 },
  btnText:  { color: 'white', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
  row:      { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  gray:     { color: '#6b7280', fontSize: 14 },
  link:     { color: '#15803d', fontWeight: '700', fontSize: 14 },
});
