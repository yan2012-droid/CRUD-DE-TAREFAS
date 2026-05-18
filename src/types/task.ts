export interface Task {
  id: string
  title: string
  status: 'pending' | 'in_progress' | 'completed'
  completion_date?: string
  created_at: string
  updated_at: string
}

export interface CreateTaskData {
  title: string
  status?: 'pending' | 'in_progress' | 'completed'
  completion_date?: string
}