import { supabase } from '../lib/supabase'
import { Task, CreateTaskData } from '../types/task'

export const taskService = {
  // Get all tasks
  getTasks: async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Task[]
  },

  // Create a new task
  createTask: async (taskData: CreateTaskData) => {
    const { data, error } = await supabase
      .from('tasks')
      .insert([taskData])
      .select()
      .single()
    
    if (error) throw error
    return data as Task
  },

  // Update a task
  updateTask: async (id: string, updates: Partial<CreateTaskData>) => {
    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as Task
  },

  // Delete a task
  deleteTask: async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Update task status and completion date
  completeTask: async (id: string) => {
    const now = new Date().toISOString()
    const { data, error } = await supabase
      .from('tasks')
      .update({
        status: 'completed',
        completion_date: now
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as Task
  }
}