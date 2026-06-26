import axios from 'axios'
import { Goal } from '../types/Goal'

const API_ROOT = process.env.REACT_APP_API_ROOT ?? ''

export async function updateGoal(goalId: string, updatedGoal: Goal): Promise<boolean> {
  try {
    await axios.put(`${API_ROOT}/api/Goal/${goalId}`, updatedGoal)
    return true
  } catch (error: any) {
    return false
  }
}
