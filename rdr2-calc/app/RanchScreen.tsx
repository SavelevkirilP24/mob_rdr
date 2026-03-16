import Slider from '@react-native-community/slider';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { animalDB } from '../data/database';

const animalFormulas: any = {
    "cow": { buy: { w: 0.1, h: 0.1, f: 0.1, a: 1.0 }, sell: { w: 0.05, h: 0.07, f: 0.07, a: 1.0 }, growth: { age: 0.05, weight: 1.5 } },
    "chicken": { buy: { w: 0.1, h: 0.1, f: 0.1, a: 1.0 }, sell: { w: 0.05, h: 0.07, f: 0.07, a: 1.0 }, growth: { age: 0.1, weight: 0.2 } },
    "pig": { buy: { w: 0.1, h: 0.1, f: 0.1, a: 1.0 }, sell: { w: 0.05, h: 0.07, f: 0.07, a: 1.0 }, growth: { age: 0.05, weight: 1.0 } },
    "sheep": { buy: { w: 0.1, h: 0.1, f: 0.1, a: 1.0 }, sell: { w: 0.05, h: 0.07, f: 0.07, a: 1.0 }, growth: { age: 0.05, weight: 0.8 } },
    "goat": { buy: { w: 0.1, h: 0.1, f: 0.1, a: 1.0 }, sell: { w: 0.05, h: 0.07, f: 0.07, a: 1.0 }, growth: { age: 0.05, weight: 0.7 } },
    "default": { buy: { w: 0.1, h: 0.1, f: 0.1, a: 1.0 }, sell: { w: 0.05, h: 0.07, f: 0.07, a: 1.0 }, growth: { age: 0.05, weight: 0.5 } }
};

export default function RanchScreen() {
  const [selectedAnimal, setSelectedAnimal] = useState('chicken');
  const [age, setAge] = useState(0); const [health, setHealth] = useState(100);
  const [weight, setWeight] = useState(0); const [fertility, setFertility] = useState(100);
  const [time, setTime] = useState(0); const [lastTimeValue, setLastTimeValue] = useState(0);
  const [buyPrice, setBuyPrice] = useState(0); 
  const [sellPrice, setSellPrice] = useState(0);

  const animal = (animalDB as any)[selectedAnimal];

  useEffect(() => { calculatePrices(); }, [age, health, weight, fertility, selectedAnimal]);

  const handleTimeChange = (newTime: number) => {
    const diff = newTime - lastTimeValue;
    setLastTimeValue(newTime); setTime(newTime);
    const formula = animalFormulas[selectedAnimal] || animalFormulas["default"];
    
    let newAge = age + (diff * formula.growth.age);
    if (newAge < 0) newAge = 0; if (newAge > animal.maxAge) newAge = animal.maxAge;
    setAge(newAge);

    let newWeight = weight + (diff * formula.growth.weight);
    if (newWeight < 0) newWeight = 0; if (newWeight > animal.maxWeight) newWeight = animal.maxWeight;
    setWeight(newWeight);
  };

  const handleAnimalSelect = (id: string) => {
    setSelectedAnimal(id); setAge(0); setHealth(100); setWeight(0); setFertility(100); setTime(0); setLastTimeValue(0);
  };

  const calculatePrices = () => {
    const base = animal.basePrice;
    const formula = animalFormulas[selectedAnimal] || animalFormulas["default"];
    const buyInc = ((weight / animal.maxWeight) * formula.buy.w) + ((health / 100) * formula.buy.h) + ((fertility / 100) * formula.buy.f);
    let finalBuy = base + (base * buyInc) - (base * ((age / animal.maxAge) * formula.buy.a));
    const sellInc = ((weight / animal.maxWeight) * formula.sell.w) + ((health / 100) * formula.sell.h) + ((fertility / 100) * formula.sell.f);
    let finalSell = base + (base * sellInc) - (base * ((age / animal.maxAge) * formula.sell.a));
    
    setBuyPrice(Math.max(0, finalBuy));
    setSellPrice(Math.max(0, finalSell));
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#1a1512' }} contentContainerStyle={{ padding: 15 }}>
      <View style={styles.card}>
        <Text style={styles.title}>🐄 Характеристики тварини</Text>
        <Text style={{ color: '#9e917d', marginBottom: 10 }}>Виберіть тип тварини:</Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          {Object.keys(animalDB).map(id => (
            <TouchableOpacity key={id} style={[styles.animalBtn, selectedAnimal === id && styles.animalBtnActive]} onPress={() => handleAnimalSelect(id)}>
              {/* МАЛЮЄМО КАРТИНКУ ЗАМІСТЬ ЕМОДЗІ */}
              <Image source={(animalDB as any)[id].image} style={{ width: 40, height: 40, resizeMode: 'contain' }} />
              <Text style={[styles.animalBtnText, selectedAnimal === id && { color: '#1a1512' }]}>{(animalDB as any)[id].name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <SliderRow label="👴 Вік (років)" value={age} max={animal.maxAge} onValueChange={setAge} />
        <SliderRow label="❤️ Здоров'я (%)" value={health} max={100} onValueChange={setHealth} step={1} />
        <SliderRow label="⚖️ Вага (кг)" value={weight} max={animal.maxWeight} onValueChange={setWeight} />
        <SliderRow label="🍼 Плодючість (%)" value={fertility} max={100} onValueChange={setFertility} step={1} />
        
        <View style={{ marginTop: 15, borderTopWidth: 1, borderTopColor: '#4a3c31', paddingTop: 15 }}>
          <SliderRow label="⏳ Час (годин/днів)" value={time} max={100} onValueChange={handleTimeChange} step={1} />
        </View>
      </View>

      <View style={[styles.card, { alignItems: 'center' }]}>
        <Text style={styles.title}>💰 Оціночна вартість</Text>
        
        {/* ВЕЛИКА КАРТИНКА ТВАРИНИ В РЕЗУЛЬТАТІ */}
        <Image source={animal.image} style={{ width: 100, height: 100, resizeMode: 'contain', marginVertical: 15 }} />
        
        <View style={[styles.priceBox, { backgroundColor: 'rgba(181, 149, 47, 0.1)' }]}>
          <Text style={styles.priceLabel}>Ціна купівлі у Торговця:</Text>
          <Text style={styles.bigPrice}>${buyPrice.toFixed(2)}</Text>
        </View>
        
        <View style={[styles.priceBox, { backgroundColor: 'rgba(90, 138, 90, 0.1)' }]}>
          <Text style={styles.priceLabel}>Ціна продажу Торговцю:</Text>
          <Text style={[styles.bigPrice, { color: '#5cb85c' }]}>${sellPrice.toFixed(2)}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const SliderRow = ({ label, value, max, onValueChange, step = 0.1 }: any) => (
  <View style={styles.sliderGroup}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
      <Text style={{ color: '#e8dcc5' }}>{label}</Text>
      <Text style={styles.sliderValue}>{value.toFixed(1)}</Text>
    </View>
    <Slider style={{ width: '100%', height: 40 }} minimumValue={0} maximumValue={max} step={step} value={value} onValueChange={onValueChange} minimumTrackTintColor="#d4af37" maximumTrackTintColor="#4a3c31" thumbTintColor="#d4af37" />
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#2a221d', borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, padding: 20, marginBottom: 20 },
  title: { color: '#d4af37', fontSize: 24, fontWeight: 'bold', marginBottom: 20, fontFamily: 'serif' },
  animalBtn: { padding: 10, borderWidth: 1, borderColor: '#4a3c31', borderRadius: 4, alignItems: 'center', minWidth: 80, marginRight: 10, backgroundColor: '#1a1512' },
  animalBtnActive: { backgroundColor: '#d4af37' },
  animalBtnText: { color: '#e8dcc5', fontSize: 13, marginTop: 10, fontWeight: 'bold' },
  sliderGroup: { backgroundColor: 'rgba(0,0,0,0.2)', padding: 10, borderRadius: 4, borderWidth: 1, borderColor: '#4a3c31', marginBottom: 15 },
  sliderValue: { backgroundColor: '#1a1512', color: '#d4af37', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, borderWidth: 1, borderColor: '#4a3c31', fontWeight: 'bold' },
  priceBox: { width: '100%', padding: 20, borderRadius: 4, borderWidth: 2, borderColor: '#4a3c31', borderStyle: 'dashed', marginBottom: 15, alignItems: 'center' },
  priceLabel: { color: '#e8dcc5', fontSize: 16, fontWeight: 'bold' },
  bigPrice: { color: '#d4af37', fontSize: 40, fontFamily: 'serif', marginTop: 10, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: {width: 2, height: 2}, textShadowRadius: 4 }
});