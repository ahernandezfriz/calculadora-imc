import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function MainButton({ onPress, title }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="w-full bg-slate-800 p-4 rounded-xl shadow-lg items-center active:bg-slate-700"
    >
      <Text className="text-white font-medium text-lg">{title}</Text>
    </TouchableOpacity>
  );
}