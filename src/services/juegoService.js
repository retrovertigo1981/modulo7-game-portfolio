import { db } from '../firebase/firebase'
import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc
} from 'firebase/firestore'

const juegosCollection = collection(db, 'games')

export const getJuegos = async () => {
    const snapshot = await getDocs(juegosCollection)

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }))
}

export const createJuego = async (juego) => {
    return await addDoc(juegosCollection, juego)
}

export const updateJuego = async (id, juego) => {
    const juegoRef = doc(db, 'games', id)
    return await updateDoc(juegoRef, juego)
}

export const deleteJuego = async (id) => {
    const juegoRef = doc(db, 'games', id)
    return await deleteDoc(juegoRef)
}