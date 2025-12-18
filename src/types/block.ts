export interface BlockVersion {
  id: string
  content: string
  createdAt: number
  createdBy: string
  createdByEmail: string
}

export interface Block {
  id: string
  order: number
  isDeleted: boolean
  currentVersionId: string
  createdAt: number
  createdBy: string
  versions: BlockVersion[]
}

export interface BlockInput {
  content: string
}
