import { useState } from 'react'
import type { Task, TaskInput } from '../api/types'
import { useTaskEdit } from '../api/useTaskEdit'
import { getTaskPatch } from '../utils/taskPatch'
import { TaskForm } from './TaskForm'

export function EditTaskForm({ task, onDone }: { task: Task; onDone: () => void }) {
  const update = useTaskEdit(task)
  const [initialValues] = useState<TaskInput>(() => ({
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    due_on: task.due_on,
    user_id: task.user_id,
  }))

  return (
    <TaskForm
      mode="edit"
      initialValues={initialValues}
      onSave={async (values) => {
        const patch = getTaskPatch(initialValues, values)
        if (Object.keys(patch).length === 0) {
          onDone()
          return
        }
        await update.mutateAsync(patch, { onSuccess: onDone })
      }}
      onCancel={onDone}
    />
  )
}
