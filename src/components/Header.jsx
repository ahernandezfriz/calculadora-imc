import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Activity } from 'lucide-react-native';

export default function Header() {
  return (
    <LinearGradient
      colors={['#f3e8ff', '#fce7f3']} 
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{ padding: 32, alignItems: 'center' }}
    >
      <View className="bg-white/50 w-12 h-12 rounded-2xl items-center justify-center mb-4 shadow-sm">
        <Activity color="#a855f7" size={24} />
      </View>
      <Text className="text-2xl font-bold text-slate-700 tracking-tight">Calculadora IMC</Text>
      <Text className="text-slate-500 text-sm mt-1">Controla tu bienestar con estilo</Text>
    </LinearGradient>
  );
}