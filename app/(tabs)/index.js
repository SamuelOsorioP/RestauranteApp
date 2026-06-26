import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  Alert,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DishCard from '../../components/DishCard';
import DishForm from '../../components/DishForm';
import { getDishes, updateDish, deleteDish } from '../../services/dishService';
export default function HomeScreen() {
  const [dishes, setDishes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editingDish, setEditingDish] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  useFocusEffect(
    useCallback(() => {
      loadDishes();
    }, [])
  );
  const loadDishes = async () => {
    try {
      setLoading(true);
      const data = await getDishes();
      setDishes(data);
    } catch (error) {
      if (Platform.OS === 'web') window.alert('Error: No se pudieron cargar los platillos');
      else Alert.alert('Error', 'No se pudieron cargar los platillos');
    } finally {
      setLoading(false);
    }
  };
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await getDishes();
      setDishes(data);
    } catch (error) {
      if (Platform.OS === 'web') window.alert('Error: No se pudieron actualizar los platillos');
      else Alert.alert('Error', 'No se pudieron actualizar los platillos');
    } finally {
      setRefreshing(false);
    }
  };
    const handleEdit = (dish) => {
    setEditingDish(dish);
    setEditModalVisible(true);
  };
  const handleSaveEdit = async (updatedData) => {
    setSavingEdit(true);
    try {
      await updateDish(editingDish.id, updatedData);
      if (Platform.OS === 'web') window.alert('✅ Éxito: Platillo actualizado correctamente');
      else Alert.alert('✅ Éxito', 'Platillo actualizado correctamente');
      setEditModalVisible(false);
      setEditingDish(null);
      loadDishes();
    } catch (error) {
      if (Platform.OS === 'web') window.alert('Error: No se pudo actualizar el platillo');
      else Alert.alert('Error', 'No se pudo actualizar el platillo');
    } finally {
      setSavingEdit(false);
    }
  };
    const handleDelete = async (id) => {
    try {
      await deleteDish(id);
      setDishes((prev) => prev.filter((d) => d.id !== id));
      if (Platform.OS === 'web') window.alert('✅ Eliminado: El platillo fue eliminado');
      else Alert.alert('✅ Eliminado', 'El platillo fue eliminado');
    } catch (error) {
      if (Platform.OS === 'web') window.alert('Error: No se pudo eliminar el platillo');
      else Alert.alert('Error', 'No se pudo eliminar el platillo');
    }
  };
    const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>🍽️</Text>
      <Text style={styles.emptyTitle}>No hay platillos</Text>
      <Text style={styles.emptySubtitle}>
        Agrega tu primer platillo en la pestaña "Agregar"
      </Text>
    </View>
  );
    const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Nuestro Menú</Text>
      <View style={styles.headerBadge}>
        <Ionicons name="restaurant" size={16} color="#FF6B35" />
        <Text style={styles.headerCount}>{dishes.length} platillos</Text>
      </View>
    </View>
  );
  if (loading && dishes.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Cargando menú...</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DishCard dish={item} onEdit={handleEdit} onDelete={handleDelete} />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={
          dishes.length === 0 ? styles.emptyList : styles.list
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FF6B35"
            colors={['#FF6B35']}
          />
        }
        showsVerticalScrollIndicator={false}
      />
      <Modal
        visible={editModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => {
                setEditModalVisible(false);
                setEditingDish(null);
              }}
            >
              <Ionicons name="close-circle" size={32} color="#E53935" />
            </TouchableOpacity>
          </View>
          <DishForm
            initialData={editingDish}
            onSubmit={handleSaveEdit}
            onCancel={() => {
              setEditModalVisible(false);
              setEditingDish(null);
            }}
            isLoading={savingEdit}
          />
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
  },
  list: {
    paddingBottom: 20,
  },
  emptyList: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 107, 53, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  headerCount: {
    color: '#FF6B35',
    fontSize: 13,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    lineHeight: 22,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
  },
  loadingText: {
    color: '#888',
    marginTop: 12,
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#1A1A2E',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
    paddingTop: 50,
  },
});
