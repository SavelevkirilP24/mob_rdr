import React, { useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { defaultDB } from '../data/database';

const db: any = defaultDB; 
const catalogItems = Object.keys(db).map(key => ({ id: key, ...db[key] }));

const categories = ['all', 'Базовий ресурс', 'Піч', 'Коваль', 'Зброяр', 'Стіл крафтів', 'Багаття'];
const levels = ['all', '1', '2', '3'];

export default function CatalogScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredItems = catalogItems.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchLvl = selectedLevel === 'all' || item.level.toString() === selectedLevel;
    return matchSearch && matchCat && matchLvl;
  });

  const renderItem = ({ item }: { item: any }) => {
    const ingKeys = Object.keys(item.ingredients || {});
    let ingredientsText = 'Базовий ресурс';
    if (ingKeys.length > 0) {
      ingredientsText = ingKeys.map(ingId => `${db[ingId]?.name || 'Невідомо'} (x${item.ingredients[ingId]})`).join(', ');
    }
    
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.iconPlaceholder}>
            <Image source={item.image} style={styles.rdrIcon} />
          </View>
          <Text style={styles.itemName}>{item.name}</Text>
        </View>

        <View style={styles.badgesContainer}>
          <Text style={styles.badge}>📍 {item.category}</Text>
          <Text style={styles.badge}>⭐ Рівень {item.level}</Text>
        </View>

        <Text style={styles.ingredientsText}>
          <Text style={{fontWeight: 'bold', color: '#e8dcc5'}}>Потребує: </Text>{ingredientsText}
        </Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1512' }}>
      <View style={styles.filtersContainer}>
        <TextInput 
          style={styles.searchInput} placeholder="🔍 Пошук за назвою..." placeholderTextColor="#9e917d"
          value={searchQuery} onChangeText={setSearchQuery}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {categories.map(cat => (
            <TouchableOpacity key={cat} style={[styles.filterChip, selectedCategory === cat && styles.filterChipActive]} onPress={() => setSelectedCategory(cat)}>
              <Text style={[styles.filterText, selectedCategory === cat && styles.filterTextActive]}>{cat === 'all' ? 'Усі професії' : cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList 
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2} 
        columnWrapperStyle={styles.row} 
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  filtersContainer: { padding: 15, paddingBottom: 5, backgroundColor: '#2a221d', borderBottomWidth: 1, borderBottomColor: '#4a3c31' },
  searchInput: { backgroundColor: '#1a1512', color: '#e8dcc5', padding: 10, borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, marginBottom: 10 },
  filterScroll: { flexDirection: 'row', marginBottom: 10 },
  filterChip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#4a3c31', marginRight: 10, backgroundColor: '#1a1512' },
  filterChipActive: { backgroundColor: '#d4af37', borderColor: '#d4af37' },
  filterText: { color: '#9e917d', fontSize: 13, fontWeight: 'bold' },
  filterTextActive: { color: '#1a1512' },
  
  listContainer: { padding: 10 },
  row: { justifyContent: 'space-between', marginBottom: 10 },
  card: { flex: 1, backgroundColor: '#2a221d', borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, padding: 15, marginHorizontal: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.8, shadowRadius: 2, elevation: 5 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#4a3c31', borderStyle: 'dashed', paddingBottom: 10, marginBottom: 10, gap: 10 },
  iconPlaceholder: { width: 40, height: 40, backgroundColor: '#1a1512', justifyContent: 'center', alignItems: 'center', borderRadius: 4 },
  rdrIcon: { width: 28, height: 28, resizeMode: 'contain' },
  itemName: { color: '#d4af37', fontSize: 16, fontWeight: 'bold', flex: 1, fontFamily: 'serif' },
  badgesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginBottom: 8 },
  badge: { backgroundColor: '#1a1512', color: '#d4af37', paddingVertical: 3, paddingHorizontal: 8, borderRadius: 10, borderWidth: 1, borderColor: '#4a3c31', fontSize: 11 },
  ingredientsText: { color: '#9e917d', fontSize: 13 }
});