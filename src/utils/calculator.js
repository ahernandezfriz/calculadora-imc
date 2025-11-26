// Calcular IMC
export const calculateIMC = (weight, height) => {
    const heightInMeters = parseFloat(height) / 100; //Altura
    const weightInKg = parseFloat(weight); // Peso
  
    if (!heightInMeters || !weightInKg || heightInMeters <= 0 || weightInKg <= 0) {
      return null;
    }
  
    const imc = weightInKg / (heightInMeters * heightInMeters);
    
    let category = '';
    let colorClass = ''; 
    let borderColor = '';
    let message = '';
  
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
  
    return {
      value: imc.toFixed(1),
      category,
      colorClass,
      borderColor,
      message
    };
  };