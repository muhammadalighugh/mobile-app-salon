import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  Dimensions 
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors } from '../constants/Colors';
import { saveBooking } from '../services/bookingService';

const { width } = Dimensions.get('window');
const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

const BookingScreen = ({ route, navigation }) => {
  const service = route.params?.service || { name: 'Service', price: 0 };
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const handleConfirmBooking = async () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert("Selection Required", "Please pick both a date and a time slot.");
      return;
    }

    try {
      await saveBooking(service, selectedDate, selectedTime);
      
      Alert.alert(
        "Booking Confirmed! ✅", 
        `Your appointment for ${service.name} has been scheduled.`,
        [
          { 
            text: "Continue", 
            onPress: () => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'MainTabs' }],
              });
            } 
          }
        ]
      );
    } catch (error) {
      console.error("Booking Error:", error);
      Alert.alert("Booking Failed", "Unable to save your appointment. Please try again.");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.serviceCard}>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceName} numberOfLines={2}>
              {service.name}
            </Text>
            <Text style={styles.servicePrice}>
              ${service.price || 0}
            </Text>
          </View>
          <Text style={styles.serviceDuration}>
            Duration: {service.duration || '60 mins'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={day => setSelectedDate(day.dateString)}
              markedDates={{
                [selectedDate]: { 
                  selected: true, 
                  selectedColor: Colors.primary,
                  selectedTextColor: '#FFFFFF'
                }
              }}
              theme={{
                calendarBackground: Colors.background,
                todayTextColor: Colors.primary,
                dayTextColor: Colors.text,
                textDisabledColor: Colors.textSecondary,
                monthTextColor: Colors.text,
                arrowColor: Colors.primary,
                selectedDayBackgroundColor: Colors.primary,
                selectedDayTextColor: '#FFFFFF',
                textSectionTitleColor: Colors.text,
                textDayFontWeight: '500',
                textMonthFontWeight: '700',
                textDayHeaderFontWeight: '600',
                textDayFontSize: 14,
                textMonthFontSize: 16,
                textDayHeaderFontSize: 13,
              }}
              minDate={new Date().toISOString().split('T')[0]}
              style={styles.calendar}
            />
          </View>
          
          {selectedDate ? (
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedLabel}>Selected Date:</Text>
              <Text style={styles.selectedValue}>{formatDate(selectedDate)}</Text>
            </View>
          ) : (
            <Text style={styles.hintText}>Tap on a date to select</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Time Slots</Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map(slot => (
              <TouchableOpacity 
                key={slot} 
                style={[
                  styles.timeSlot, 
                  selectedTime === slot && styles.timeSlotSelected
                ]}
                onPress={() => setSelectedTime(slot)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.timeText, 
                  selectedTime === slot && styles.timeTextSelected
                ]}>
                  {slot}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {selectedTime ? (
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedLabel}>Selected Time:</Text>
              <Text style={styles.selectedValue}>{selectedTime}</Text>
            </View>
          ) : (
            <Text style={styles.hintText}>Tap on a time slot to select</Text>
          )}
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.bookingSummary}>
          {selectedDate && selectedTime ? (
            <>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Date:</Text>
                <Text style={styles.summaryValue}>{formatDate(selectedDate)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Time:</Text>
                <Text style={styles.summaryValue}>{selectedTime}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total:</Text>
                <Text style={styles.totalPrice}>${service.price || 0}</Text>
              </View>
            </>
          ) : (
            <Text style={styles.selectPrompt}>Select date and time to continue</Text>
          )}
        </View>
        
        <TouchableOpacity 
          style={[
            styles.confirmButton, 
            (!selectedDate || !selectedTime) && styles.confirmButtonDisabled
          ]} 
          onPress={handleConfirmBooking}
          disabled={!selectedDate || !selectedTime}
          activeOpacity={0.9}
        >
          <Text style={styles.confirmButtonText}>
            {selectedDate && selectedTime ? 'Confirm Booking' : 'Select Date & Time'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.background,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: Colors.text,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100, // Extra space for footer
  },
  serviceCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    flex: 1,
    marginRight: 12,
  },
  servicePrice: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
  serviceDuration: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  calendarContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  calendar: {
    borderRadius: 8,
  },
  selectedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginRight: 8,
  },
  selectedValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  hintText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  timeSlot: {
    width: (width - 48) / 3, // 3 columns with padding
    backgroundColor: Colors.surface,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    marginBottom: 12,
  },
  timeSlotSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  timeTextSelected: {
    color: '#FFFFFF',
  },
  spacer: {
    height: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  bookingSummary: {
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
  },
  selectPrompt: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 8,
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  confirmButtonDisabled: {
    backgroundColor: Colors.border,
    shadowOpacity: 0,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default BookingScreen;