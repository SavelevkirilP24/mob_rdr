import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler'; // Потрібно для свайпів

import CalcScreen from './CalcScreen';
import CatalogScreen from './CatalogScreen';
import RanchScreen from './RanchScreen';

export default function AppScreen() {
  const [activeTab, setActiveTab] = useState('calc'); 

  return (
    // Обгортка для жестів (свайп вліво)
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.tabContainer}>
            <TouchableOpacity style={[styles.tabButton, activeTab === 'catalog' && styles.tabButtonActive]} onPress={() => setActiveTab('catalog')}>
              <Text style={[styles.tabText, activeTab === 'catalog' && styles.tabTextActive]}>📜 КАТАЛОГ</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tabButton, activeTab === 'calc' && styles.tabButtonActive]} onPress={() => setActiveTab('calc')}>
              <Text style={[styles.tabText, activeTab === 'calc' && styles.tabTextActive]}>⚙️ КАЛЬКУЛЯТОР</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tabButton, activeTab === 'ranch' && styles.tabButtonActive]} onPress={() => setActiveTab('ranch')}>
              <Text style={[styles.tabText, activeTab === 'ranch' && styles.tabTextActive]}>🐄 РАНЧО</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          {activeTab === 'catalog' && <CatalogScreen />}
          {activeTab === 'calc' && <CalcScreen />}
          {activeTab === 'ranch' && <RanchScreen />}
        </View>
        <StatusBar style="light" />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1512' },
  header: { backgroundColor: '#2a221d', borderBottomWidth: 2, borderBottomColor: '#4a3c31', paddingTop: 40 },
  tabContainer: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  tabButton: { flex: 1, paddingVertical: 15, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabButtonActive: { borderBottomColor: '#d4af37' },
  tabText: { color: '#e8dcc5', fontSize: 11, fontWeight: 'bold', textAlign: 'center' },
  tabTextActive: { color: '#d4af37' }
});