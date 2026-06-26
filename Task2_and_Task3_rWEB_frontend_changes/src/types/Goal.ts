export interface Goal {
  id: string
  name: string | null
  targetAmount: number
  targetDate: string | null
  balance?: number
  created?: string
  transactionIds?: string[] | null
  tagIds?: string[] | null
  icon: string | null
  userId: string | null
}
