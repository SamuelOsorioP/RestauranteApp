import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
export default function DishCard({ dish, onEdit, onDelete }) {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };
  const confirmDelete = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(`¿Estás seguro de que deseas eliminar "${dish.name}"?`)) {
        onDelete(dish.id);
      }
    } else {
      Alert.alert(
        'Eliminar Platillo',
        `¿Estás seguro de que deseas eliminar "${dish.name}"?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Eliminar',
            style: 'destructive',
            onPress: () => onDelete(dish.id),
          },
        ]
      );
    }
  };
  const categoryEmoji = {
    entrada: '🥗',
    principal: '🍖',
    postre: '🍰',
    bebida: '🥤',
    especial: '⭐',
  };
  return (
    <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {dish.imageBase64 ? (
          <Image
            source={{ uri: `data:image/jpeg;base64,${dish.imageBase64}` }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Ionicons name="restaurant-outline" size={48} color="#555" />
            <Text style={styles.placeholderText}>Sin imagen</Text>
          </View>
        )}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {categoryEmoji[dish.category] || '🍽️'}{' '}
            {dish.category
              ? dish.category.charAt(0).toUpperCase() + dish.category.slice(1)
              : 'General'}
          </Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.name} numberOfLines={1}>
            {dish.name}
          </Text>
          <Text style={styles.description} numberOfLines={2}>
            {dish.description || 'Sin descripción'}
          </Text>
          <View style={styles.footer}>
            <Text style={styles.price}>
              ${dish.price ? Number(dish.price).toLocaleString('es-CO') : '0'}
            </Text>
            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.actionBtn, styles.editBtn]}
                onPress={() => onEdit(dish)}
              >
                <Ionicons name="pencil" size={18} color="#FF6B35" />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, styles.deleteBtn]}
                onPress={confirmDelete}
              >
                <Ionicons name="trash" size={18} color="#E53935" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#16213E',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: 180,
  },
  placeholderImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#0F3460',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
    marginTop: 8,
    fontSize: 14,
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(26, 26, 46, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  infoContainer: {
    padding: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#AAAAAA',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF6B35',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: 'rgba(255, 107, 53, 0.15)',
  },
  deleteBtn: {
    backgroundColor: 'rgba(229, 57, 53, 0.15)',
  },
});
