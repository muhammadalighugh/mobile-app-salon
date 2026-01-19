import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, FlatList, TouchableOpacity, 
  TextInput, SafeAreaView, Image, LayoutAnimation, Platform, UIManager 
} from 'react-native';
import { Colors } from '../constants/Colors';
import { logout } from '../services/authService';
import { Feather } from '@expo/vector-icons';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const SERVICES = [
  { id: '1', name: 'Haircut & Styling', price: '$50', duration: '45 min', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000', description: 'Experience a premium styling session.' },
  { id: '2', name: 'Luxury Facial', price: '$80', duration: '60 min', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800', description: 'A rejuvenating deep-cleansing facial.' },
  { id: '3', name: 'Royal Pedicure', price: '$45', duration: '45 min', image: 'https://www.playsalon.in/wp-content/uploads/2018/06/10-Reasons-why-you-should-get-a-Manicure-and-Pedicure.jpg', description: 'Red polish perfection.' },
  { id: '4', name: 'Hair Spa & Repair', price: '$75', duration: '60 min', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkW2uN74I7V_kFnKfY3sqSUV4f61FfVQa_Zg&s', description: 'Revitalize with deep conditioning.' },
  { id: '5', name: 'Bridal Makeup', price: '$150', duration: '120 min', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1000', description: 'Expert bridal makeup artistry.' }
];

const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [filteredServices, setFilteredServices] = useState(SERVICES);

  const handleSearch = (text) => {
    setSearch(text);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const filtered = SERVICES.filter(item => 
      item.name.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredServices(filtered);
  };

  const renderServiceCard = ({ item }) => (
    <TouchableOpacity 
      activeOpacity={0.85}
      style={styles.card} 
      onPress={() => navigation.navigate('ServiceDetail', { service: item })}
    >
      <Image source={{ uri: item.image }} style={styles.thumbnail} />
      
      <View style={styles.cardInfo}>
        <Text style={styles.serviceName}>{item.name}</Text>
        <View style={styles.detailsBadge}>
          <Feather name="clock" size={12} color={Colors.primary} />
          <Text style={styles.serviceDetails}>{item.duration} • {item.price}</Text>
        </View>
      </View>
      
      <View style={styles.arrowCircle}>
        <Feather name="chevron-right" size={20} color={Colors.primary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentWrapper}>
        {/* Header Section */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.appTitle}>GCUF Beauty Porlar</Text>
            <Text style={styles.subGreeting}>Services Only For CS and IT Department </Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Feather name="power" size={18} color={Colors.error} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchWrapper}>
          <View style={styles.searchContainer}>
            <Feather name="search" size={18} color="#A0A0A0" style={{ marginRight: 10 }} />
            <TextInput 
              placeholder="Search treatments..." 
              style={styles.searchInput} 
              placeholderTextColor="#A0A0A0"
              value={search}
              onChangeText={handleSearch}
            />
          </View>
        </View>

        {/* List Section */}
        <FlatList
          data={filteredServices}
          keyExtractor={(item) => item.id}
          renderItem={renderServiceCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<Text style={styles.sectionTitle}>Exclusive Collection</Text>}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Feather name="search" size={40} color="#D1D1D1" />
              <Text style={styles.emptyText}>No results found.</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F4F1F8', // Soft Royal Lavender/Gray Tint
  },
  contentWrapper: {
    flex: 1,
    marginTop: Platform.OS === 'android' ? 40 : 10, // Pushes content down from the top
  },
  topBar: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 25, 
    paddingVertical: 20 
  },
  appTitle: { 
    fontSize: 22, 
    fontWeight: '800', 
    letterSpacing: 2, 
    color: '#1A1A1A',
  },
  subGreeting: { 
    fontSize: 13, 
    color: '#707070', 
    textTransform: 'uppercase', 
    letterSpacing: 1, 
    marginTop: 2 
  },
  logoutBtn: { 
    padding: 12, 
    borderRadius: 15, 
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2
  },
  searchWrapper: { 
    paddingHorizontal: 25, 
    marginBottom: 20 
  },
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    paddingHorizontal: 18, 
    height: 54, 
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3
  },
  searchInput: { 
    flex: 1, 
    fontSize: 15, 
    color: '#333', 
    fontWeight: '500' 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#1A1A1A', 
    marginBottom: 15 
  },
  listContent: { 
    paddingHorizontal: 25, 
    paddingBottom: 40 
  },
  card: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    padding: 10, 
    borderRadius: 22, 
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 15,
    elevation: 5
  },
  thumbnail: { 
    width: 85, 
    height: 85, 
    borderRadius: 18, 
    marginRight: 15 
  },
  cardInfo: { 
    flex: 1 
  },
  serviceName: { 
    fontSize: 17, 
    fontWeight: '700', 
    color: '#1A1A1A', 
    marginBottom: 5 
  },
  detailsBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 5 
  },
  serviceDetails: { 
    fontSize: 13, 
    color: '#666', 
    fontWeight: '600' 
  },
  arrowCircle: { 
    width: 34, 
    height: 34, 
    borderRadius: 12, 
    backgroundColor: '#F8F8F8', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  emptyState: { 
    alignItems: 'center', 
    marginTop: 60 
  },
  emptyText: { 
    marginTop: 10, 
    color: '#A0A0A0', 
    fontSize: 14 
  }
});

export default HomeScreen;