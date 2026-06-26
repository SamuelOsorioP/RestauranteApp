import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import DishForm from '../../components/DishForm';
import { addDish } from '../../services/dishService';
export default function AddDishScreen() {
  const [loading, setLoading] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const handleAddDish = async (dishData) => {
    setLoading(true);
    try {
      await addDish(dishData);
      if (Platform.OS === 'web') {
        window.alert(`✅ "${dishData.name}" se añadió al menú correctamente.`);
        setResetKey((prev) => prev + 1);
      } else {
        Alert.alert(
          '✅ ¡Platillo Agregado!',
          `"${dishData.name}" se añadió al menú correctamente.`,
          [
            {
              text: 'OK',
              onPress: () => {
                setResetKey((prev) => prev + 1);
              },
            },
          ]
        );
      }
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert('❌ Error: No se pudo agregar el platillo. Verifica las reglas de Firestore e intenta de nuevo.');
      } else {
        Alert.alert(
          '❌ Error',
          'No se pudo agregar el platillo. Verifica las reglas de Firestore e intenta de nuevo.'
        );
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={styles.container}>
      <DishForm
        key={resetKey}
        onSubmit={handleAddDish}
        isLoading={loading}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
  },
});
