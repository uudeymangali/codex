import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const statusSteps = ['Confirmed', 'Preparing', 'Picked Up', 'Delivered'];
const activeStep = 'Preparing';

const orderItems = [
  { quantity: 1, name: 'Spicy Paneer Wrap' },
  { quantity: 2, name: 'Masala Fries' },
  { quantity: 1, name: 'Mango Lassi' },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <View style={styles.screen}>
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.mapPlaceholder}>
              <Text style={styles.mapText}>Map View</Text>
            </View>

            <View style={styles.statusCard}>
              <View style={styles.statusLine} />
              <View style={styles.steps}>
                {statusSteps.map((step) => {
                  const isActive = step === activeStep;

                  return (
                    <View key={step} style={styles.step}>
                      <View
                        style={[
                          styles.stepDot,
                          isActive && styles.activeStepDot,
                        ]}
                      />
                      <Text
                        style={[
                          styles.stepLabel,
                          isActive && styles.activeStepLabel,
                        ]}
                      >
                        {step}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.eyebrow}>Restaurant</Text>
              <Text style={styles.restaurantName}>Tandoori Street Kitchen</Text>
              <View style={styles.items}>
                {orderItems.map((item) => (
                  <View key={item.name} style={styles.itemRow}>
                    <Text style={styles.itemQuantity}>{item.quantity}x</Text>
                    <Text style={styles.itemName}>{item.name}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.courierSection}>
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoInitials}>AK</Text>
              </View>
              <View style={styles.courierInfo}>
                <Text style={styles.eyebrow}>Delivery person</Text>
                <Text style={styles.courierName}>Arjun Kapoor</Text>
              </View>
              <Pressable style={styles.callButton}>
                <Text style={styles.callButtonText}>Call</Text>
              </Pressable>
            </View>

            <View style={styles.etaBlock}>
              <Text style={styles.etaLabel}>Estimated delivery time</Text>
              <Text style={styles.etaTime}>24 min</Text>
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <Pressable style={styles.trackButton}>
              <Text style={styles.trackButtonText}>Track Order</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF8F1',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFF8F1',
  },
  content: {
    padding: 20,
    paddingBottom: 116,
  },
  mapPlaceholder: {
    height: 214,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D8DDE3',
    borderWidth: 1,
    borderColor: '#C4CBD3',
  },
  mapText: {
    color: '#5C6570',
    fontSize: 18,
    fontWeight: '700',
  },
  statusCard: {
    marginTop: 20,
    paddingTop: 10,
    paddingHorizontal: 2,
  },
  statusLine: {
    position: 'absolute',
    top: 18,
    left: 32,
    right: 32,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#E5D6C7',
  },
  steps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  step: {
    width: 78,
    alignItems: 'center',
    gap: 8,
  },
  stepDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#F4E8DA',
    borderWidth: 3,
    borderColor: '#D7C7B8',
  },
  activeStepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginTop: -3,
    backgroundColor: '#FF7A1A',
    borderColor: '#FFD8B8',
  },
  stepLabel: {
    color: '#8A8178',
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
    fontWeight: '700',
  },
  activeStepLabel: {
    color: '#202124',
  },
  section: {
    marginTop: 28,
  },
  eyebrow: {
    color: '#8A8178',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  restaurantName: {
    marginTop: 6,
    color: '#202124',
    fontSize: 24,
    fontWeight: '800',
  },
  items: {
    marginTop: 14,
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemQuantity: {
    width: 32,
    color: '#FF7A1A',
    fontSize: 15,
    fontWeight: '800',
  },
  itemName: {
    color: '#3C3A38',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 24,
    backgroundColor: '#E7D8C8',
  },
  courierSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photoPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#263238',
  },
  photoInitials: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  courierInfo: {
    flex: 1,
    marginLeft: 14,
  },
  courierName: {
    marginTop: 4,
    color: '#202124',
    fontSize: 18,
    fontWeight: '800',
  },
  callButton: {
    minWidth: 78,
    minHeight: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#163B2F',
  },
  callButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  etaBlock: {
    marginTop: 38,
    alignItems: 'center',
  },
  etaLabel: {
    color: '#706861',
    fontSize: 14,
    fontWeight: '700',
  },
  etaTime: {
    marginTop: 8,
    color: '#202124',
    fontSize: 34,
    fontWeight: '900',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    paddingTop: 14,
    backgroundColor: '#FFF8F1',
    borderTopWidth: 1,
    borderTopColor: '#EFE0D0',
  },
  trackButton: {
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF7A1A',
    shadowColor: '#FF7A1A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 5,
  },
  trackButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },
});
