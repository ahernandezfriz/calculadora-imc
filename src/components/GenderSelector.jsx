import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { User } from 'lucide-react-native';

 {/* Selector de Género */}
export default function GenderSelector({ selectedGender, onSelect }) {
  return (
    <View className="flex-row gap-4 mb-6">
      <TouchableOpacity
        onPress={() => onSelect('male')}
        className={`flex-1 p-4 rounded-2xl border-2 items-center gap-2 ${
          selectedGender === 'male'
            ? 'border-blue-200 bg-blue-50'
            : 'border-transparent bg-slate-50'
        }`}
      >
        <User color={selectedGender === 'male' ? '#2563eb' : '#94a3b8'} size={24} />
        <Text className={`text-sm font-medium ${selectedGender === 'male' ? 'text-blue-600' : 'text-slate-400'}`}>
          Hombre
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onSelect('female')}
        className={`flex-1 p-4 rounded-2xl border-2 items-center gap-2 ${
          selectedGender === 'female'
            ? 'border-pink-200 bg-pink-50'
            : 'border-transparent bg-slate-50'
        }`}
      >
        <User color={selectedGender === 'female' ? '#db2777' : '#94a3b8'} size={24} />
        <Text className={`text-sm font-medium ${selectedGender === 'female' ? 'text-pink-600' : 'text-slate-400'}`}>
          Mujer
        </Text>
      </TouchableOpacity>
    </View>
  );
}