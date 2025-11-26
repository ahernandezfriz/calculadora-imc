📱 Calculadora IMC - React Native
Una aplicación móvil moderna y minimalista para calcular el Índice de Masa Corporal (IMC). Diseñada con un enfoque en la experiencia de usuario (UI/UX) utilizando tonos pastel y una interfaz limpia.
✨ Características
🎨 Diseño Moderno: Interfaz minimalista creada con Tailwind CSS (NativeWind).
⚡ Rápida y Fluida: Construida sobre la arquitectura de Expo.
📱 Multiplataforma: Código base listo para Android e iOS.
🧩 Arquitectura Modular: Componentes reutilizables y código limpio.
🖼️ Iconografía: Uso de lucide-react-native para una estética visual consistente.
🛠️ Tecnologías Usadas
React Native (Framework Principal)
Expo (Entorno de desarrollo)
NativeWind (Tailwind CSS para móviles)
React Native Safe Area Context (Manejo de notches y áreas seguras)
Expo Linear Gradient (Fondos degradados)
🚀 Cómo ejecutar el proyecto
Sigue estos pasos para probar la aplicación en tu entorno local:
Clonar el repositorio
git clone [https://github.com/TU_USUARIO/calculadora-imc-movil.git](https://github.com/TU_USUARIO/calculadora-imc-movil.git)
cd calculadora-imc-movil


Instalar dependencias
npm install


Ejecutar la aplicación
npx expo start -c


Probar en tu dispositivo
Escanea el código QR con la app Expo Go (Android) o la cámara (iOS).
O presiona a para abrir en emulador Android.
📂 Estructura del Proyecto
El proyecto sigue una estructura modular para facilitar la escalabilidad:
/
├── App.js              # Punto de entrada principal
├── src/
│   ├── components/     # Componentes reutilizables (Header, Inputs, Botones)
│   └── utils/          # Lógica de negocio (Cálculo matemático del IMC)
├── assets/             # Imágenes e iconos
├── global.css          # Configuración de estilos Tailwind
└── ...config files
