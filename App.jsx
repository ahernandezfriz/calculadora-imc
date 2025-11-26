import React, { useState } from 'react';
// IMPORTANTE: Importar el CSS global al inicio para NativeWind v4

import './global.css';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { Ruler, Weight, User, Activity, RotateCcw, Heart } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from './src/components/Header';
import GenderSelector from './src/components/GenderSelector';
import InputCard from './src/components/InputCard';
import MainButton from './src/components/MainButton';
import ResultCard from './src/components/ResultCard';


export default function App() {
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    age: '',
    gender: 'female'
  });
  
  const [result, setResult] = useState(null);

  const handleChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (result) setResult(null);
  };

  const handleGenderSelect = (gender) => {
    setFormData(prev => ({ ...prev, gender }));
    if (result) setResult(null);
  };

  const calculateIMC = () => {
    const heightInMeters = parseFloat(formData.height) / 100;
    const weightInKg = parseFloat(formData.weight);

    if (heightInMeters > 0 && weightInKg > 0) {
      const imc = weightInKg / (heightInMeters * heightInMeters);
      let category = '';
      let colorClass = ''; 
      let borderColor = '';
      let message = '';

      // Definimos clases de Tailwind directamente para texto y bordes
      if (imc < 18.5) {
        category = 'Bajo Peso';
        colorClass = 'text-blue-600';
        borderColor = 'border-blue-200';
        message = 'Es importante mantener una dieta equilibrada.';
      } else if (imc >= 18.5 && imc < 24.9) {
        category = 'Peso Normal';
        colorClass = 'text-green-600';
        borderColor = 'border-green-200';
        message = '¡Excelente trabajo! Mantén tu estilo de vida.';
      } else if (imc >= 25 && imc < 29.9) {
        category = 'Sobrepeso';
        colorClass = 'text-orange-600';
        borderColor = 'border-orange-200';
        message = 'Considera aumentar tu actividad física.';
      } else {
        category = 'Obesidad';
        colorClass = 'text-red-600';
        borderColor = 'border-red-200';
        message = 'Consulta con un especialista para un plan saludable.';
      }

      setResult({
        value: imc.toFixed(1),
        category,
        colorClass,
        borderColor,
        message
      });
    }
  };

  const handleCalculate = () => {
    const calculationResult = calculateIMC(formData.weight, formData.height);
    if (calculationResult) {
      setResult(calculationResult);
    }
  };

  const resetForm = () => {
    setFormData({
      height: '',
      weight: '',
      age: '',
      gender: 'female'
    });
    setResult(null);
  };

  return (
    <SafeAreaProvider>
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
          
          <View className="bg-white/80 w-full rounded-3xl shadow-sm border border-white overflow-hidden mb-4">
            
            {/* Header con Gradiente 
                Nota: LinearGradient no soporta className por defecto, usamos style inline.
            */}
            {/* }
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
          {*/}

          <Header />

            <View className="p-6 space-y-6">
              
              {/* Selector de Género */}
              <GenderSelector 
                  selectedGender={formData.gender}
                  onSelect={(gender) => handleChange('gender', gender)}
              />

              {/*}
              <View className="flex-row gap-4 mb-6">
                <TouchableOpacity
                  onPress={() => handleGenderSelect('male')}
                  className={`flex-1 p-4 rounded-2xl border-2 items-center gap-2 ${
                    formData.gender === 'male'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-transparent bg-slate-50'
                  }`}
                >
                  <User color={formData.gender === 'male' ? '#2563eb' : '#94a3b8'} size={24} />
                  <Text className={`text-sm font-medium ${formData.gender === 'male' ? 'text-blue-600' : 'text-slate-400'}`}>
                    Hombre
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleGenderSelect('female')}
                  className={`flex-1 p-4 rounded-2xl border-2 items-center gap-2 ${
                    formData.gender === 'female'
                      ? 'border-pink-200 bg-pink-50'
                      : 'border-transparent bg-slate-50'
                  }`}
                >
                  <User color={formData.gender === 'female' ? '#db2777' : '#94a3b8'} size={24} />
                  <Text className={`text-sm font-medium ${formData.gender === 'female' ? 'text-pink-600' : 'text-slate-400'}`}>
                    Mujer
                  </Text>
                </TouchableOpacity>
              </View>
                {*/}

              {/* Grid de Inputs */}
              <View className="flex-row flex-wrap justify-between gap-4 mb-6">
                
                {/* Edad */}
                <InputCard 
                    label="Edad"
                    value={formData.age}
                    onChange={(val) => handleChange('age', val)}
                    placeholder="25"
                    containerClass="w-[47%]"
                    IconComponent={<User color="#94a3b8" size={16} />}
                  />
                {/*}
                <View className="w-[47%] space-y-2">
                  <Text className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Edad</Text>
                  <View className="relative">
                    <TextInput
                      keyboardType="numeric"
                      value={formData.age}
                      onChangeText={(val) => handleChange('age', val)}
                      placeholder="25"
                      className="w-full bg-slate-50 text-slate-700 rounded-xl p-4 pl-10 h-14"
                      placeholderTextColor="#cbd5e1"
                    />
                    <View className="absolute left-3 top-4">
                      <User color="#94a3b8" size={16} />
                    </View>
                  </View>
                </View>
              {*/}

                {/* Peso */}
                <InputCard 
                    label="Peso (kg)"
                    value={formData.weight}
                    onChange={(val) => handleChange('weight', val)}
                    placeholder="70"
                    containerClass="w-[47%]"
                    IconComponent={<Weight color="#94a3b8" size={16} />}
                  />
                {/*}
                <View className="w-[47%] space-y-2">
                  <Text className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Peso (kg)</Text>
                  <View className="relative">
                    <TextInput
                      keyboardType="numeric"
                      value={formData.weight}
                      onChangeText={(val) => handleChange('weight', val)}
                      placeholder="70"
                      className="w-full bg-slate-50 text-slate-700 rounded-xl p-4 pl-10 h-14"
                      placeholderTextColor="#cbd5e1"
                    />
                    <View className="absolute left-3 top-4">
                      <Weight color="#94a3b8" size={16} />
                    </View>
                  </View>
                </View>
            {*/}

                {/* Altura */}
                <InputCard 
                    label="Altura (cm)"
                    value={formData.height}
                    onChange={(val) => handleChange('height', val)}
                    placeholder="170"
                    containerClass="w-full mt-2"
                    IconComponent={<Ruler color="#94a3b8" size={16} />}
                />
                {/*}
                <View className="w-full space-y-2 mt-2">
                  <Text className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Altura (cm)</Text>
                  <View className="relative">
                    <TextInput
                      keyboardType="numeric"
                      value={formData.height}
                      onChangeText={(val) => handleChange('height', val)}
                      placeholder="170"
                      className="w-full bg-slate-50 text-slate-700 rounded-xl p-4 pl-10 h-14"
                      placeholderTextColor="#cbd5e1"
                    />
                    <View className="absolute left-3 top-4">
                      <Ruler color="#94a3b8" size={16} />
                    </View>
                  </View>
                </View>
                {*/}
              </View>

              {/* Botón Calcular */}
              <MainButton 
                  title="Calcular IMC" 
                  onPress={handleCalculate} 
                />
              {/*}
              <TouchableOpacity
                onPress={calculateIMC}
                className="w-full bg-slate-800 p-4 rounded-xl shadow-lg items-center active:bg-slate-700"
              >
                <Text className="text-white font-medium text-lg">Calcular IMC</Text>
              </TouchableOpacity>
              {*/}

              {/* Tarjeta de Resultados */}
              <ResultCard 
                  result={result} 
                  onReset={resetForm} 
                />
              {/*}
              {result && (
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
                    onPress={resetForm}
                    className="w-full mt-4 flex-row items-center justify-center gap-2"
                  >
                    <RotateCcw color="#94a3b8" size={16} />
                    <Text className="text-slate-400 font-medium text-sm">Calcular de nuevo</Text>
                  </TouchableOpacity>
                </View>
              )}
            {*/}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}