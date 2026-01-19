import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  ActivityIndicator, 
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView
} from 'react-native';
import { Colors } from '../constants/Colors';

// Make sure this import is correct
import { register } from '../services/authService';

const SignUpScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    password: '' 
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = "Please enter a valid phone number";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await register(
        formData.email.trim(), 
        formData.password, 
        formData.name.trim(), 
        formData.phone.trim()
      );
      
      // Success - App.js will detect the new user and switch to MainTabs
      // You could optionally show a success message
      Alert.alert(
        "Success!", 
        "Your account has been created successfully.",
        [{ text: "OK" }]
      );
      
    } catch (error) {
      // Handle specific Firebase/auth errors
      let errorMessage = "Registration failed. Please try again.";
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = "This email is already registered. Please use a different email.";
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = "Invalid email address.";
      } else if (error.code === 'auth/weak-password') {
        errorMessage = "Password is too weak. Please use a stronger password.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert("Registration Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView 
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join our exclusive service community</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <TextInput 
                style={[styles.input, errors.name && styles.inputError]} 
                placeholder="Full Name" 
                placeholderTextColor={Colors.textSecondary}
                value={formData.name}
                onChangeText={(val) => handleInputChange('name', val)}
                autoCapitalize="words"
                editable={!loading}
              />
              {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
            </View>

            <View style={styles.inputContainer}>
              <TextInput 
                style={[styles.input, errors.email && styles.inputError]} 
                placeholder="Email Address" 
                placeholderTextColor={Colors.textSecondary}
                value={formData.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(val) => handleInputChange('email', val)}
                editable={!loading}
              />
              {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
            </View>

            <View style={styles.inputContainer}>
              <TextInput 
                style={[styles.input, errors.phone && styles.inputError]} 
                placeholder="Phone Number" 
                placeholderTextColor={Colors.textSecondary}
                value={formData.phone}
                keyboardType="phone-pad"
                onChangeText={(val) => handleInputChange('phone', val)}
                editable={!loading}
              />
              {errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null}
            </View>

            <View style={styles.inputContainer}>
              <TextInput 
                style={[styles.input, errors.password && styles.inputError]} 
                placeholder="Password (min. 6 characters)" 
                placeholderTextColor={Colors.textSecondary}
                value={formData.password}
                secureTextEntry
                onChangeText={(val) => handleInputChange('password', val)}
                editable={!loading}
              />
              {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
            </View>
            
            <TouchableOpacity 
              style={[styles.button, loading && styles.buttonDisabled]} 
              onPress={handleSignUp} 
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Text style={styles.buttonText}>Register Now</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.link} 
              onPress={() => navigation.goBack()}
              disabled={loading}
            >
              <Text style={styles.linkText}>
                Already have an account?{' '}
                <Text style={{color: Colors.primary, fontWeight: '700'}}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  container: { 
    flexGrow: 1, 
    backgroundColor: Colors.background, 
    padding: 24, 
    justifyContent: 'center',
    paddingVertical: 40,
  },
  header: { 
    marginBottom: 30,
    alignItems: 'center',
  },
  title: { 
    fontSize: 32, 
    fontWeight: '700', 
    color: Colors.text,
    textAlign: 'center',
  },
  subtitle: { 
    fontSize: 16, 
    color: Colors.textSecondary, 
    marginTop: 8,
    textAlign: 'center',
  },
  form: {
    marginTop: 10,
  },
  inputContainer: {
    marginBottom: 15,
  },
  input: { 
    height: 55, 
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 5,
    fontSize: 16, 
    color: Colors.text,
    paddingHorizontal: 15,
    backgroundColor: Colors.surface,
  },
  inputError: {
    borderColor: Colors.error,
  },
  errorText: {
    color: Colors.error,
    fontSize: 12,
    marginLeft: 5,
  },
  button: { 
    backgroundColor: Colors.primary, 
    height: 55, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 25,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: { 
    color: '#FFF', 
    fontSize: 18, 
    fontWeight: '600' 
  },
  link: { 
    marginTop: 25, 
    alignItems: 'center' 
  },
  linkText: { 
    color: Colors.textSecondary, 
    fontSize: 14 
  },
});

export default SignUpScreen;