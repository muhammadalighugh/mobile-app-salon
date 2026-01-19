import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Updated to the new way
import { updateProfile } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';
import { Colors } from '../constants/Colors';
import { Feather } from '@expo/vector-icons';

const EditProfileScreen = ({ navigation }) => {
  const user = auth.currentUser;
  const [name, setName] = useState(user?.displayName || '');

  const handleUpdate = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Name cannot be empty");
      return;
    }
    try {
      await updateProfile(user, { displayName: name });
      Alert.alert("Success", "Profile updated! ✨");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Edit Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Display Name</Text>
        <TextInput 
          style={styles.input} 
          value={name} 
          onChangeText={setName} 
          placeholder="Enter your name"
          placeholderTextColor={Colors.textSecondary}
        />
        
        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 20 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.text },
  form: { marginTop: 20 },
  label: { fontSize: 14, color: Colors.textSecondary, marginBottom: 8 },
  input: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, marginBottom: 25, color: Colors.text },
  button: { backgroundColor: Colors.primary, padding: 18, borderRadius: 12, alignItems: 'center', elevation: 2 },
  buttonText: { color: '#FFF', fontWeight: '700', fontSize: 16 }
});

export default EditProfileScreen;