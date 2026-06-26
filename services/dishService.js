import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebaseConfig';
const COLLECTION_NAME = 'dishes';
export const addDish = async (dish) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...dish,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...dish };
  } catch (error) {
    console.error('Error al agregar platillo:', error);
    throw error;
  }
};
export const getDishes = async () => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const dishes = [];
    querySnapshot.forEach((doc) => {
      dishes.push({ id: doc.id, ...doc.data() });
    });
    return dishes;
  } catch (error) {
    console.error('Error al obtener platillos:', error);
    throw error;
  }
};
export const updateDish = async (id, updatedData) => {
  try {
    const dishRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(dishRef, {
      ...updatedData,
      updatedAt: serverTimestamp(),
    });
    return { id, ...updatedData };
  } catch (error) {
    console.error('Error al actualizar platillo:', error);
    throw error;
  }
};
export const deleteDish = async (id) => {
  try {
    const dishRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(dishRef);
    return id;
  } catch (error) {
    console.error('Error al eliminar platillo:', error);
    throw error;
  }
};
