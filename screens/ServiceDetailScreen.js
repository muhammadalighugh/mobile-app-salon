import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, ScrollView, Platform } from 'react-native';
import { Colors } from '../constants/Colors';
import { Feather } from '@expo/vector-icons';

const ServiceDetailScreen = ({ route, navigation }) => {
  const { service } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentWrapper}>
        
        {/* Header - Styled like Home Screen */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Feather name="arrow-left" size={22} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Details</Text>
          <TouchableOpacity style={styles.favoriteBtn}>
            <Feather name="heart" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Main Hero Image */}
          <View style={styles.imageContainer}>
            <Image 
              source={{ uri: service.image }} 
              style={styles.mainImage}
              resizeMode="cover"
            />
          </View>

          {/* Service Title */}
          <View style={styles.infoContainer}>
            <Text style={styles.name}>{service.name}</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Feather name="clock" size={14} color={Colors.primary} />
                <Text style={styles.statText}>{service.duration}</Text>
              </View>
              <View style={styles.stat}>
                <Feather name="tag" size={14} color={Colors.primary} />
                <Text style={styles.statText}>{service.price}</Text>
              </View>
            </View>

            {/* Description */}
            <Text style={styles.sectionTitle}>About Service</Text>
            <Text style={styles.description}>{service.description}</Text>
            
            {/* Guarantee / Premium Note */}
            <View style={styles.premiumNote}>
              <Feather name="shield" size={16} color="#666" />
              <Text style={styles.noteText}>Performed by our top-tier master professionals.</Text>
            </View>
          </View>

          {/* Bottom Padding for scroll */}
          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Floating Luxury Footer */}
        <View style={styles.footerWrapper}>
          <TouchableOpacity 
            activeOpacity={0.9}
            style={styles.bookButton}
            onPress={() => navigation.navigate('BookingCalendar', { service })}
          >
            <Text style={styles.bookButtonText}>Book Experience</Text>
            <Feather name="chevron-right" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F4F1F8' // Matches your new Home Screen background
  },
  contentWrapper: {
    flex: 1,
    marginTop: Platform.OS === 'android' ? 40 : 10,
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 25, 
    height: 60,
    marginBottom: 10
  },
  backBtn: { 
    padding: 10, 
    borderRadius: 15, 
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2
  },
  headerTitle: { 
    fontSize: 16, 
    fontWeight: '800', 
    letterSpacing: 2, 
    color: '#1A1A1A', 
    textTransform: 'uppercase' 
  },
  favoriteBtn: { padding: 8 },
  
  scrollContent: { paddingHorizontal: 25 },

  imageContainer: { 
    width: '100%', 
    height: 320, 
    borderRadius: 30, 
    backgroundColor: '#FFF',
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 10,
    overflow: 'hidden'
  },
  mainImage: { width: '100%', height: '100%' },

  infoContainer: { paddingHorizontal: 5 },
  name: { 
    fontSize: 26, 
    fontWeight: '800', 
    color: '#1A1A1A', 
    marginBottom: 15,
    letterSpacing: -0.5
  },
  statsRow: { flexDirection: 'row', marginBottom: 30, gap: 12 },
  stat: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EFEFEF'
  },
  statText: { marginLeft: 8, color: '#1A1A1A', fontWeight: '700', fontSize: 14 },

  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#1A1A1A', 
    marginBottom: 12 
  },
  description: { 
    fontSize: 15, 
    color: '#555', 
    lineHeight: 24,
    fontWeight: '400' 
  },
  premiumNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 25,
    backgroundColor: '#E8E4ED',
    padding: 12,
    borderRadius: 12
  },
  noteText: { fontSize: 13, color: '#666', fontStyle: 'italic' },

  // Floating Footer Styling
  footerWrapper: { 
    position: 'absolute', 
    bottom: 30, // Keeps distance from bottom
    width: '100%', 
    paddingHorizontal: 25 
  },
  bookButton: { 
    backgroundColor: Colors.primary, 
    height: 65, 
    borderRadius: 22, 
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 10,
    shadowColor: Colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8 
  },
  bookButtonText: { color: '#FFF', fontSize: 18, fontWeight: '800', letterSpacing: 0.5 },
});

export default ServiceDetailScreen;