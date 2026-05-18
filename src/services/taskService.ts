import { supabase } from '../lib/supabase'
import { Task, CreateTaskData } from '../types/task'

export const taskService = {
  // Get all tasks
  getTasks: async () => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Error fetching tasks:', error)
        throw new Error(`Failed to fetch tasks: ${error.message}`)
      }
      
      return data as Task[]
    } catch (error) {
      console.error('getTasks error:', error)
      throw error
    }
  },

  // Create a new task
  createTask: async (taskData: CreateTaskData) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([taskData])
        .select()
        .single()
      
      if (error) {
        console.error('Error creating task:', error)
        throw new Error(`Failed to create task: ${error.message}`)
      }
      
      return data as Task
    } catch (error) {
      console.error('createTask error:', error)
      throw error
    }
  },

  // Update a task
  updateTask: async (id: string, updates: Partial<CreateTaskData>) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      
      if (error) {
        console.error('Error updating task:', error)
        throw new Error(`Failed to update task: ${error.message}`)
      }
      
      return data as Task
    } catch (error) {
      console.error('updateTask error:', error)
      throw error
    }
  },

  // Delete a task
  deleteTask: async (id: string) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)
      
      if (error) {
        console.error('Error deleting task:', error)
        throw new Error(`Failed to delete task: ${error.message}`)
      }
    } catch (error) {
      console.error('deleteTask error:', error)
      throw error
    }
  },

  // Update task status and completion date
  completeTask: async (id: string) => {
    try {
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
      
      if (error) {
        console.error('Error completing task:', error)
        throw new Error(`Failed to complete task: ${error.message}`)
      }
      
      return data as Task
    } catch (error) {
      console.error('completeTask error:', error)
      throw error
    }
  }
}