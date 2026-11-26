import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '../firebase/config';

const COLECCION = 'productos';

const normalizar = (documento) => ({
  firestoreId: documento.id,
  ...documento.data()
});

export async function obtenerProductos() {
  const snapshot = await getDocs(collection(db, COLECCION));
  return snapshot.docs.map(normalizar);
}

export async function obtenerProductoPorId(id) {
  const referenciaDirecta = doc(db, COLECCION, id);
  const snapshotDirecto = await getDoc(referenciaDirecta);

  if (snapshotDirecto.exists()) {
    return normalizar(snapshotDirecto);
  }

  const numero = Number(id);
  if (!Number.isNaN(numero)) {
    const consulta = query(
      collection(db, COLECCION),
      where('id', '==', numero),
      limit(1)
    );
    const snapshot = await getDocs(consulta);
    if (!snapshot.empty) return normalizar(snapshot.docs[0]);
  }

  return null;
}

async function siguienteIdNumerico() {
  const productos = await obtenerProductos();
  const ids = productos
    .map((producto) => Number(producto.id))
    .filter((id) => Number.isInteger(id));
  return ids.length ? Math.max(...ids) + 1 : 1;
}

export async function crearProducto(producto) {
  const id = await siguienteIdNumerico();
  const datos = { ...producto, id };
  const referencia = await addDoc(collection(db, COLECCION), datos);
  return { firestoreId: referencia.id, ...datos };
}

export async function actualizarProducto(firestoreId, producto) {
  await updateDoc(doc(db, COLECCION, firestoreId), producto);
}

export async function eliminarProducto(firestoreId) {
  await deleteDoc(doc(db, COLECCION, firestoreId));
}
