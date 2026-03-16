import AsyncStorage from '@react-native-async-storage/async-storage'; // Додали для збереження
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import Animated, { FadeInLeft, Layout } from 'react-native-reanimated';
import { defaultDB } from '../data/database';

const db: any = defaultDB; 
const catalogItems = Object.keys(db).map(key => ({ id: key, ...db[key] }));
const categories = ['Усі предмети', 'Базовий ресурс', 'Піч', 'Коваль', 'Зброяр', 'Стіл крафтів', 'Багаття'];

export default function CalcScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Усі предмети');
  const [qty, setQty] = useState(''); // 1. Поле тепер порожнє за замовчуванням
  const [craftList, setCraftList] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<any>({});

  // ЗАВАНТАЖЕННЯ ДАНИХ ПРИ ВІДКРИТТІ
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedList = await AsyncStorage.getItem('@craft_list');
        if (savedList) {
          setCraftList(JSON.parse(savedList));
        }
      } catch (e) {
        console.log("Помилка завантаження даних", e);
      }
    };
    loadData();
  }, []);

  // ЗБЕРЕЖЕННЯ ДАНИХ ПРИ КОЖНІЙ ЗМІНІ СПИСКУ
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('@craft_list', JSON.stringify(craftList));
      } catch (e) {
        console.log("Помилка збереження даних", e);
      }
    };
    saveData();
  }, [craftList]);

  const filteredItems = useMemo(() => {
    return catalogItems.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCat = selectedCategory === 'Усі предмети' || item.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [searchQuery, selectedCategory]);

  const addItem = (item: any) => {
    // 2. ПЕРЕВІРКА НА ПОРОЖНЄ ПОЛЕ АБО 0
    const amount = parseInt(qty);
    if (!qty || isNaN(amount) || amount < 1) {
      Alert.alert('⚠️ Увага', 'Будь ласка, введіть кількість предметів (мінімум 1).');
      return;
    }

    setCraftList([{ id: item.id, item, qty: amount }, ...craftList]);
    setSearchQuery(''); 
    setQty(''); // Скидаємо поле знову до порожнього
    setShowDropdown(false);
  };

  const removeItem = (index: number) => {
    const newList = [...craftList];
    newList.splice(index, 1);
    setCraftList(newList);
  };

  const updateItemQty = (index: number, newQty: string) => {
    let amount = parseInt(newQty);
    if (isNaN(amount) || amount < 1) amount = 1;
    const newList = [...craftList];
    newList[index].qty = amount;
    setCraftList(newList);
  };

  const toggleNode = (nodeId: string) => {
    setExpandedNodes({ ...expandedNodes, [nodeId]: !expandedNodes[nodeId] });
  };

  const renderTree = (itemId: string, itemQty: number, depth = 0, parentPath = '') => {
    const item = db[itemId];
    if (!item) return null;
    const ingKeys = Object.keys(item.ingredients || {});
    const hasChildren = ingKeys.length > 0;
    const currentPath = `${parentPath}-${itemId}`;
    const isExpanded = expandedNodes[currentPath] !== false;

    return (
      <View key={currentPath} style={[styles.treeNode, depth > 0 && styles.treeChildren]}>
        <TouchableOpacity style={styles.itemCard} disabled={!hasChildren} onPress={() => toggleNode(currentPath)}>
          <Text style={[styles.toggleArrow, !hasChildren && {color: 'transparent'}]}>{isExpanded ? '▼' : '▶'}</Text>
          <Image source={item.image} style={styles.treeIcon} />
          <Text style={{ color: '#e8dcc5', fontSize: 14 }}><Text style={{fontWeight: 'bold'}}>{item.name}</Text> x {itemQty}</Text>
        </TouchableOpacity>
        {hasChildren && isExpanded && (
          <View>{ingKeys.map(ingId => renderTree(ingId, item.ingredients[ingId] * itemQty, depth + 1, currentPath))}</View>
        )}
      </View>
    );
  };

  const renderRightActions = (index: number) => (
    <TouchableOpacity style={styles.deleteSwipeBtn} onPress={() => removeItem(index)}>
      <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>🗑️ Видалити</Text>
    </TouchableOpacity>
  );

  const totals = useMemo(() => {
    let t: any = {};
    const addIngs = (itemId: string, mult: number) => {
      const it = db[itemId];
      const keys = Object.keys(it.ingredients || {});
      if (keys.length === 0) t[itemId] = (t[itemId] || 0) + mult;
      else keys.forEach(k => addIngs(k, it.ingredients[k] * mult));
    };
    craftList.forEach(c => addIngs(c.id, c.qty));
    return t;
  }, [craftList]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#1a1512' }} contentContainerStyle={{ padding: 15 }} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.title}>⚙️ Калькулятор</Text>
        <Text style={styles.label}>Категорія:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 15 }}>
          {categories.map(cat => (
             <TouchableOpacity key={cat} style={[styles.chip, selectedCategory === cat && styles.chipActive]} onPress={() => {setSelectedCategory(cat); setSearchQuery('');}}>
               <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>{cat}</Text>
             </TouchableOpacity>
          ))}
        </ScrollView>
        <Text style={styles.label}>Пошук предмета:</Text>
        <View style={{ zIndex: 10 }}>
          <TextInput style={styles.input} placeholder="🔍 Почніть вводити..." placeholderTextColor="#9e917d" value={searchQuery} onChangeText={(t) => {setSearchQuery(t); setShowDropdown(t.length > 0);}} />
          {showDropdown && filteredItems.length > 0 && (
            <View style={styles.dropdown}>
              {filteredItems.slice(0, 5).map(item => (
                <TouchableOpacity key={item.id} style={styles.dropdownItem} onPress={() => {
                  setSearchQuery(item.name); // Підставляємо назву в інпут
                  setShowDropdown(false);
                }}>
                  <Image source={item.image} style={{ width: 24, height: 24, resizeMode: 'contain' }} />
                  <Text style={{ color: '#e8dcc5', flex: 1 }}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
        <Text style={styles.label}>Кількість:</Text>
        <TextInput style={[styles.input, { marginBottom: 15 }]} keyboardType="numeric" placeholder="Наприклад: 10" placeholderTextColor="#4a3c31" value={qty} onChangeText={setQty} />
        <TouchableOpacity style={styles.primaryBtn} onPress={() => addItem(filteredItems[0])} disabled={filteredItems.length === 0}>
          <Text style={styles.primaryBtnText}>➕ Додати до списку</Text>
        </TouchableOpacity>
      </View>

      {craftList.length > 0 && (
        <View style={[styles.card, { marginTop: 20 }]}>
          <Text style={styles.title}>📊 Результат</Text>
          
          {craftList.map((craftItem, index) => (
            <Animated.View key={craftItem.id + index} entering={FadeInLeft.duration(300)} layout={Layout.springify()}>
              <Swipeable renderRightActions={() => renderRightActions(index)}>
                <View style={styles.resultBlock}>
                  <View style={styles.resultHeader}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <Image source={craftItem.item.image} style={{ width: 24, height: 24, resizeMode: 'contain' }} />
                      <Text style={{ color: '#e8dcc5', fontWeight: 'bold', fontSize: 16 }}>{craftItem.item.name}</Text>
                      <TextInput style={styles.qtyInput} keyboardType="numeric" value={craftItem.qty.toString()} onChangeText={(val) => updateItemQty(index, val)} />
                    </View>
                    <Text style={{color: '#9e917d', fontSize: 10}}>👈 Свайп</Text>
                  </View>
                  {renderTree(craftItem.id, craftItem.qty)}
                </View>
              </Swipeable>
            </Animated.View>
          ))}

          <View style={styles.totalsArea}>
            <Text style={{ color: '#e8dcc5', fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>Всього матеріалів:</Text>
            <View style={styles.totalsGrid}>
              {Object.keys(totals).map(id => (
                <View key={id} style={styles.totalItem}>
                  <Image source={db[id].image} style={{ width: 30, height: 30, resizeMode: 'contain', marginBottom: 5 }} />
                  <Text style={{ color: '#e8dcc5', fontSize: 12, textAlign: 'center' }}>{db[id].name}</Text>
                  <Text style={{ color: '#d4af37', fontWeight: 'bold', fontSize: 16 }}>x {totals[id]}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#2a221d', borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, padding: 20 },
  title: { color: '#d4af37', fontSize: 24, fontWeight: 'bold', marginBottom: 15, fontFamily: 'serif' },
  label: { color: '#9e917d', fontSize: 14, marginBottom: 5, marginTop: 10 },
  input: { backgroundColor: '#1a1512', color: '#e8dcc5', padding: 12, borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, fontSize: 16 },
  primaryBtn: { backgroundColor: '#d4af37', padding: 15, borderRadius: 4, alignItems: 'center' },
  primaryBtnText: { color: '#1a1512', fontWeight: 'bold', fontSize: 16 },
  chip: { backgroundColor: '#1a1512', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#4a3c31', marginRight: 10 },
  chipActive: { backgroundColor: '#d4af37' },
  chipText: { color: '#9e917d', fontWeight: 'bold' },
  chipTextActive: { color: '#1a1512' },
  dropdown: { position: 'absolute', top: 50, left: 0, right: 0, backgroundColor: '#3b302a', borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, zIndex: 100 },
  dropdownItem: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderBottomWidth: 1, borderBottomColor: '#4a3c31' },
  
  resultBlock: { backgroundColor: '#2a221d', marginBottom: 10, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: '#4a3c31', borderStyle: 'dashed' },
  resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.2)', padding: 10, borderRadius: 4, marginBottom: 15 },
  qtyInput: { backgroundColor: '#1a1512', color: '#d4af37', borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, width: 50, textAlign: 'center', padding: 5, fontWeight: 'bold' },
  deleteSwipeBtn: { backgroundColor: '#b33939', justifyContent: 'center', alignItems: 'center', width: 100, borderRadius: 4, marginBottom: 25 },
  
  treeNode: { marginTop: 5 },
  treeChildren: { marginLeft: 10, paddingLeft: 10, borderLeftWidth: 2, borderLeftColor: '#4a3c31', borderStyle: 'dashed' },
  itemCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1512', borderWidth: 1, borderColor: '#4a3c31', padding: 6, borderRadius: 4, alignSelf: 'flex-start', marginBottom: 5 },
  toggleArrow: { color: '#d4af37', fontSize: 12, marginRight: 8, width: 15, textAlign: 'center' },
  treeIcon: { width: 18, height: 18, resizeMode: 'contain', marginRight: 8 },

  totalsArea: { marginTop: 20, paddingTop: 15, borderTopWidth: 1, borderTopColor: '#4a3c31', borderStyle: 'dashed' },
  totalsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  totalItem: { backgroundColor: '#1a1512', borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, padding: 10, alignItems: 'center', width: '30%' }
});