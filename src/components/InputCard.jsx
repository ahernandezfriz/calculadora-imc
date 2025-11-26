import React from 'react';
import { View, Text, TextInput } from 'react-native';

// Recibimos el Icono como una prop (IconComponent)
export default function InputCard({ label, value, onChange, placeholder, IconComponent, containerClass }) {
  return (
    <View className={`space-y-2 ${containerClass}`}>
      <Text className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">{label}</Text>
      <View className="relative">
        <TextInput
          keyboardType="numeric"
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          className="w-full bg-slate-50 text-slate-700 rounded-xl p-4 pl-10 h-14"
          placeholderTextColor="#cbd5e1"
        />
        <View className="absolute left-3 top-4">
          {IconComponent}
        </View>
      </View>
    </View>
  );
}
