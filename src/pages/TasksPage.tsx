import { useState, useEffect } from 'react'
import { Task, CreateTaskData } from '../types/task'
import { taskService } from '../services/taskService'
import { showSuccess, showError } from '../utils/toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, CheckCircle, Circle, Clock, Trash2 } from 'lucide-react'

const TasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'completed'>('all')

  // Load tasks
  const loadTasks = async () => {
    try {
      setLoading(true)
      const tasksData = await taskService.getTasks()
      setTasks(tasksData)
    } catch (error) {
      showError('Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  // Create new task
  const handleCreateTask = async () => {
    if (!newTaskTitle.trim()) return

    try {
      await taskService.createTask({
        title: newTaskTitle.trim(),
        status: 'pending'
      })
      setNewTaskTitle('')
      showSuccess('Task created successfully')
      loadTasks()
    } catch (error) {
      showError('Failed to create task')
    }
  }

  // Update task status
  const handleUpdateStatus = async (taskId: string, newStatus: Task['status']) => {
    try {
      const now = new Date().toISOString()
      
      if (newStatus === 'completed') {
        await taskService.completeTask(taskId)
      } else {
        await taskService.updateTask(taskId, {
          status: newStatus,
          completion_date: newStatus === 'completed' ? now : null
        })
      }
      
      showSuccess('Task updated successfully')
      loadTasks()
    } catch (error) {
      showError('Failed to update task')
    }
  }

  // Delete task
  const handleDeleteTask = async (taskId: string) => {
    try {
      await taskService.deleteTask(taskId)
      showSuccess('Task deleted successfully')
      loadTasks()
    } catch (error) {
      showError('Failed to delete task')
    }
  }

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    return task.status === filter
  })

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'pending': return <Circle className="w-4 h-4" />
      case 'in_progress': return <Clock className="w-4 h-4" />
      case 'completed': return <CheckCircle className="w-4 h-4" />
      default: return <Circle className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Task Manager</h1>
          <p className="text-gray-600">Manage your tasks efficiently</p>
        </div>

        {/* Create Task Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add New Task</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Enter task title..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCreateTask()}
                className="flex-1"
              />
              <Button 
                onClick={handleCreateTask}
                disabled={!newTaskTitle.trim()}
                className="px-6"
              >
                Add
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filter Buttons */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {(['all', 'pending', 'in_progress', 'completed'] as const).map((status) => (
            <Button
              key={status}
              variant={filter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(status)}
              className="flex-shrink-0"
            >
              {status === 'all' ? 'All' : status.replace('_', ' ')}
            </Button>
          ))}
        </div>

        {/* Tasks List */}
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading tasks...</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <p className="text-gray-500">No tasks found</p>
                </CardContent>
              </Card>
            ) : (
              filteredTasks.map((task) => (
                <Card key={task.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-2">{task.title}</h3>
                      <div className="flex items-center space-x-3">
                        <Badge 
                          variant="secondary"
                          className={`${getStatusColor(task.status)} flex items-center space-x-1`}
                        >
                          {getStatusIcon(task.status)}
                          <span className="capitalize">{task.status.replace('_', ' ')}</span>
                        </Badge>
                        {task.completion_date && (
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {new Date(task.completion_date).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      {task.status !== 'completed' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleUpdateStatus(task.id, 
                            task.status === 'pending' ? 'in_progress' : 'completed'
                          )}
                        >
                          {task.status === 'pending' ? 'Start' : 'Complete'}
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default TasksPage