import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '@lib/firebase'
import { Block, BlockInput, BlockVersion } from '../types/block'
import { useAuth } from './useAuth'

export function useBlocks() {
  const [blocks, setBlocks] = useState<Block[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    const q = query(collection(db, 'blocks'), orderBy('order', 'asc'))

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const blocksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Block[]
      setBlocks(blocksData)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  async function addBlock(input: BlockInput) {
    if (!user) return

    const maxOrder =
      blocks.length > 0 ? Math.max(...blocks.map((b) => b.order)) : -1
    const newOrder = maxOrder + 1

    const versionId = crypto.randomUUID()
    const version: BlockVersion = {
      id: versionId,
      content: input.content,
      createdAt: Date.now(),
      createdBy: user.uid,
      createdByEmail: user.email || '',
    }

    const newBlock = {
      order: newOrder,
      isDeleted: false,
      currentVersionId: versionId,
      createdAt: Date.now(),
      createdBy: user.uid,
      versions: [version],
    }

    await addDoc(collection(db, 'blocks'), newBlock)
  }

  async function editBlock(blockId: string, content: string) {
    if (!user) return

    const block = blocks.find((b) => b.id === blockId)
    if (!block) return

    const versionId = crypto.randomUUID()
    const newVersion: BlockVersion = {
      id: versionId,
      content,
      createdAt: Date.now(),
      createdBy: user.uid,
      createdByEmail: user.email || '',
    }

    const updatedVersions = [...block.versions, newVersion]

    await updateDoc(doc(db, 'blocks', blockId), {
      currentVersionId: versionId,
      versions: updatedVersions,
    })
  }

  async function deleteBlock(blockId: string) {
    await updateDoc(doc(db, 'blocks', blockId), {
      isDeleted: true,
    })
  }

  async function reorderBlocks(reorderedBlocks: Block[]) {
    const batch = writeBatch(db)

    reorderedBlocks.forEach((block, index) => {
      const blockRef = doc(db, 'blocks', block.id)
      batch.update(blockRef, { order: index })
    })

    await batch.commit()
  }

  return {
    blocks: blocks.filter((b) => !b.isDeleted),
    loading,
    addBlock,
    editBlock,
    deleteBlock,
    reorderBlocks,
  }
}
