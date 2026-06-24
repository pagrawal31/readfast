import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore'
import type { Bucket } from '../../types/bucket'

export function bucketFromFirestore(doc: QueryDocumentSnapshot<DocumentData>): Bucket | null {
  const data = doc.data()

  if (
    typeof data.name !== 'string' ||
    typeof data.description !== 'string' ||
    typeof data.icon !== 'string' ||
    typeof data.order !== 'number'
  ) {
    return null
  }

  return {
    id: doc.id,
    name: data.name,
    description: data.description,
    icon: data.icon,
    order: data.order,
  }
}

export function bucketToFirestore(bucket: Bucket) {
  return {
    name: bucket.name,
    description: bucket.description,
    icon: bucket.icon,
    order: bucket.order,
    published: true,
  }
}
