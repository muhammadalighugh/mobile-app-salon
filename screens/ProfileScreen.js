import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native'; // Add this
import { auth } from '../services/firebaseConfig';
import { logout } from '../services/authService';
import { Colors } from '../constants/Colors';
import { Feather } from '@expo/vector-icons';

const ProfileScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(auth.currentUser);

  // This runs every time you navigate TO this screen
  useFocusEffect(
    useCallback(() => {
      // Reload the user from Firebase to get the updated name
      setUserData(auth.currentUser);
    }, [])
  );

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", onPress: logout, style: "destructive" }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          {/* Shows first letter of name or email */}
          <Text style={styles.avatarText}>
            {(userData?.displayName || userData?.email)?.charAt(0).toUpperCase()}
          </Text>
        </View>
        
        {/* Dynamic Name Display */}
        <Text style={styles.userName}>
          {userData?.displayName || "Guest User"}
        </Text>
        <Text style={styles.email}>{userData?.email}</Text>
        
        <View style={styles.badge}>
          <Text style={styles.role}>Premium Member 👑</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity 
          style={styles.menuItem} 
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Feather name="user" size={20} color={Colors.text} />
          <Text style={styles.menuText}>Edit Profile</Text>
          <Feather name="chevron-right" size={20} color={Colors.border} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
          <Feather name="log-out" size={20} color={Colors.error} />
          <Text style={[styles.menuText, { color: Colors.error }]}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { alignItems: 'center', marginTop: 20, marginBottom: 30 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 4 },
  avatarText: { color: '#FFF', fontSize: 36, fontWeight: '700' },
  userName: { fontSize: 22, fontWeight: '700', color: Colors.text },
  email: { fontSize: 14, color: Colors.textSecondary, marginTop: 2 },
  badge: { backgroundColor: '#FFF9E6', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, marginTop: 10, borderWidth: 1, borderColor: '#FFE082' },
  role: { fontSize: 12, color: '#B8860B', fontWeight: '600' },
  menu: { paddingHorizontal: 20 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 18, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#F0F0F0', elevation: 1 },
  menuText: { flex: 1, marginLeft: 15, fontSize: 16, fontWeight: '500', color: Colors.text },
});

export default ProfileScreen;