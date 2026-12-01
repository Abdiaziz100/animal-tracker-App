import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Alert,
  ActivityIndicator, StyleSheet, ScrollView,
  KeyboardAvoidingView, Platform, StatusBar
} from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName]               = useState('');
  const [email, setEmail]                     = useState('');
  const [phone, setPhone]                     = useState('');
  const [farmName, setFarmName]               = useState('');
  const [farmLocation, setFarmLocation]       = useState('');
  const [password, setPassword]               = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading]                 = useState(false);
  const [emailError, setEmailError]           = useState('');
  const { register } = useAuth();

  const handleRegister = async () => {
    setEmailError('');
    if (!fullName || !email || !password) {
      Alert.alert('Error', 'Full name, email and password are required');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    const result = await register(email, password, fullName, phone, farmName, farmLocation);
    setLoading(false);
    if (!result.success) {
      if (result.error?.toLowerCase().includes('already') ||
          result.error?.toLowerCase().includes('registered') ||
          result.error?.toLowerCase().includes('exists')) {
        setEmailError('This email is already registered. Please login instead.');
      } else {
        Alert.alert('Registration Failed', result.error);
      }
    }
  };

  const Field = ({ label, ...props }) => (
    <View style={s.fieldWrap}>
      <Text style={s.label}>{label}</Text>
      <TextInput style={s.input} placeholderTextColor="#9ca3af" {...props} />
    </View>
  );

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor="#15803d" />
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.top}>
          <Text style={s.emoji}>🐄</Text>
          <Text style={s.appName}>Livestock Tracker</Text>
          <Text style={s.tagline}>Official Farmer Registration</Text>
        </View>

        {/* Form card */}
        <View style={s.card}>

          {/* Personal */}
          <Text style={s.sectionTitle}>👤 Personal Details</Text>
          <Field label="Full Name *" placeholder="Your full name" value={fullName} onChangeText={setFullName} />

          <View style={s.fieldWrap}>
            <Text style={s.label}>Email Address *</Text>
            <TextInput
              style={[s.input, emailError ? s.inputError : null]}
              placeholder="your@email.com"
              placeholderTextColor="#9ca3af"
              value={email}
              onChangeText={(t) => { setEmail(t); setEmailError(''); }}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {emailError ? (
              <View style={s.errorBox}>
                <Text style={s.errorText}>⚠️ {emailError}</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text style={s.errorLink}>Login here →</Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>

          <Field label="Phone Number" placeholder="+254 700 000 000" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

          {/* Farm */}
          <Text style={s.sectionTitle}>🏡 Farm Details</Text>
          <Field label="Farm Name" placeholder="e.g., Green Valley Farm" value={farmName} onChangeText={setFarmName} />
          <Field label="Farm Location / County" placeholder="e.g., Nakuru County, Kenya" value={farmLocation} onChangeText={setFarmLocation} />

          {/* Security */}
          <Text style={s.sectionTitle}>🔒 Security</Text>
          <Field label="Password *" placeholder="Min 6 characters" value={password} onChangeText={setPassword} secureTextEntry />
          <Field label="Confirm Password *" placeholder="Repeat password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />

          <TouchableOpacity style={[s.btn, loading && s.btnDisabled]} onPress={handleRegister} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={s.btnText}>Create Account</Text>}
          </TouchableOpacity>

          <View style={s.row}>
            <Text style={s.gray}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={s.link}>Login</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#15803d' },
  top: { alignItems: 'center', paddingTop: 60, paddingBottom: 36, backgroundColor: '#15803d' },
  emoji:   { fontSize: 56 },
  appName: { fontSize: 28, fontWeight: 'bold', color: 'white', marginTop: 10 },
  tagline: { fontSize: 13, color: '#bbf7d0', marginTop: 6 },
  card: {
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 28,
    paddingBottom: 40,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#15803d', marginTop: 8, marginBottom: 12 },
  fieldWrap: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#111827',
  },
  inputError: { borderColor: '#dc2626', backgroundColor: '#fef2f2' },
  errorBox: { backgroundColor: '#fef2f2', padding: 10, borderRadius: 8, marginTop: 6, borderWidth: 1, borderColor: '#fecaca' },
  errorText: { color: '#dc2626', fontSize: 13 },
  errorLink: { color: '#15803d', fontWeight: '700', marginTop: 4, fontSize: 13 },
  btn: {
    backgroundColor: '#15803d',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#15803d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  btnDisabled: { backgroundColor: '#9ca3af', elevation: 0 },
  btnText: { color: 'white', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
  row:  { flexDirection: 'row', justifyContent: 'center' },
  gray: { color: '#6b7280', fontSize: 14 },
  link: { color: '#15803d', fontWeight: '700', fontSize: 14 },
});
