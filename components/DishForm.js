import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
const CATEGORIES = [
  { key: 'entrada', label: '🥗 Entrada', color: '#4CAF50' },
  { key: 'principal', label: '🍖 Principal', color: '#FF6B35' },
  { key: 'postre', label: '🍰 Postre', color: '#E91E63' },
  { key: 'bebida', label: '🥤 Bebida', color: '#2196F3' },
  { key: 'especial', label: '⭐ Especial', color: '#FFD700' },
];
export default function DishForm({ initialData, onSubmit, onCancel, isLoading }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('principal');
  const [imageBase64, setImageBase64] = useState(null);
  const isEditing = !!initialData;
  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setDescription(initialData.description || '');
      setPrice(initialData.price?.toString() || '');
      setCategory(initialData.category || 'principal');
      setImageBase64(initialData.imageBase64 || null);
    }
  }, [initialData]);
  const takePhoto = async () => {
    if (Platform.OS === 'web') {
      window.alert('La cámara nativa solo está disponible en dispositivos móviles físicos (Android/iOS). Desde la PC (Web), por favor usa la opción de "Galería".');
      return;
    }
    
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permiso Denegado',
          'Se necesita acceso a la cámara para tomar fotos de los platillos.'
        );
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        base64: true,
        quality: 0.5, 
        allowsEditing: true,
        aspect: [16, 9],
      });
      if (!result.canceled && result.assets[0]) {
        setImageBase64(result.assets[0].base64);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo iniciar la cámara.');
    }
  };
    const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permiso Denegado',
        'Se necesita acceso a la galería para seleccionar fotos.'
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      base64: true,
      quality: 0.5,
      allowsEditing: true,
      aspect: [16, 9],
    });
    if (!result.canceled && result.assets[0]) {
      setImageBase64(result.assets[0].base64);
    }
  };
    const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'El nombre del platillo es obligatorio');
      return;
    }
    if (!price.trim() || isNaN(Number(price))) {
      Alert.alert('Error', 'Ingresa un precio válido');
      return;
    }
    onSubmit({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      category,
      imageBase64,
    });
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>
          {isEditing ? '✏️ Editar Platillo' : '➕ Nuevo Platillo'}
        </Text>
        <View style={styles.imageSection}>
          {imageBase64 ? (
            <View style={styles.imagePreviewContainer}>
              <Image
                source={{ uri: `data:image/jpeg;base64,${imageBase64}` }}
                style={styles.imagePreview}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={styles.removeImageBtn}
                onPress={() => setImageBase64(null)}
              >
                <Ionicons name="close-circle" size={28} color="#E53935" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="camera-outline" size={48} color="#555" />
              <Text style={styles.imagePlaceholderText}>
                Toma o selecciona una foto
              </Text>
            </View>
          )}
          <View style={styles.imageButtons}>
            <TouchableOpacity style={styles.cameraBtn} onPress={takePhoto}>
              <Ionicons name="camera" size={20} color="#FFF" />
              <Text style={styles.cameraBtnText}>Cámara</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.galleryBtn} onPress={pickImage}>
              <Ionicons name="images" size={20} color="#FFF" />
              <Text style={styles.cameraBtnText}>Galería</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nombre del Platillo *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ej: Bandeja Paisa"
            placeholderTextColor="#666"
            maxLength={50}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe el platillo..."
            placeholderTextColor="#666"
            multiline
            numberOfLines={3}
            maxLength={200}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Precio (COP) *</Text>
          <View style={styles.priceInputContainer}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
              style={[styles.input, styles.priceInput]}
              value={price}
              onChangeText={setPrice}
              placeholder="15000"
              placeholderTextColor="#666"
              keyboardType="numeric"
            />
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Categoría</Text>
          <View style={styles.categoryContainer}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.key}
                style={[
                  styles.categoryChip,
                  category === cat.key && {
                    backgroundColor: cat.color,
                    borderColor: cat.color,
                  },
                ]}
                onPress={() => setCategory(cat.key)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    category === cat.key && styles.categoryChipTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <Ionicons
                  name={isEditing ? 'checkmark-circle' : 'add-circle'}
                  size={22}
                  color="#FFF"
                />
                <Text style={styles.submitBtnText}>
                  {isEditing ? 'Guardar Cambios' : 'Agregar Platillo'}
                </Text>
              </>
            )}
          </TouchableOpacity>
          {onCancel && (
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
              <Text style={styles.cancelBtnText}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 24,
    textAlign: 'center',
  },
  imageSection: {
    marginBottom: 24,
    alignItems: 'center',
  },
  imagePreviewContainer: {
    position: 'relative',
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  removeImageBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 14,
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: '#16213E',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0F3460',
    borderStyle: 'dashed',
  },
  imagePlaceholderText: {
    color: '#666',
    marginTop: 8,
    fontSize: 14,
  },
  imageButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  cameraBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  galleryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#0F3460',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  cameraBtnText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: '#CCCCCC',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#16213E',
    borderRadius: 12,
    padding: 14,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#0F3460',
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },
  priceInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    color: '#FF6B35',
    fontSize: 22,
    fontWeight: '700',
    marginRight: 8,
  },
  priceInput: {
    flex: 1,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#0F3460',
    backgroundColor: '#16213E',
  },
  categoryChipText: {
    color: '#AAAAAA',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },
  submitBtn: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
    elevation: 4,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '700',
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#333',
  },
  cancelBtnText: {
    color: '#AAAAAA',
    fontSize: 16,
    fontWeight: '600',
  },
});
