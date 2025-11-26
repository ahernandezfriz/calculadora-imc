import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Heart, RotateCcw } from 'lucide-react-native';

export default function ResultCard({ result, onReset }) {
  if (!result) return null;

  return (
    <View className="mt-6">
      <View className={`bg-slate-50 rounded-2xl p-6 border relative overflow-hidden ${result.borderColor}`}>
        <View className="flex-row justify-between items-start mb-2">
          <View>
            <Text className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tu Resultado</Text>
            <Text className="text-3xl font-bold text-slate-700 mt-1">{result.value}</Text>
          </View>
          <View className={`px-3 py-1 rounded-full border bg-white ${result.category === 'Peso Normal' ? 'border-green-200' : 'border-slate-200'}`}>
            <Text className={`text-xs font-semibold ${result.colorClass}`}>
              {result.category}
            </Text>
          </View>
        </View>
        
        <Text className="text-slate-500 text-sm leading-relaxed mt-2 mb-4">
          {result.message}
        </Text>

        <View className="pt-4 border-t border-slate-200 flex-row items-center gap-2">
          <Heart color="#f472b6" size={12} fill="#f472b6" />
          <Text className="text-xs text-slate-400">Basado en cálculo estándar OMS</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        onPress={onReset}
        className="w-full mt-4 flex-row items-center justify-center gap-2"
      >
        <RotateCcw color="#94a3b8" size={16} />
        <Text className="text-slate-400 font-medium text-sm">Calcular de nuevo</Text>
      </TouchableOpacity>
    </View>
  );
}