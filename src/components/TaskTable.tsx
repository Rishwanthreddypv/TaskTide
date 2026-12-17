import { Avatar, Badge, Group, Table, Text, VisuallyHidden } from '@mantine/core'
import { Link } from 'react-router'
import type { Task } from '../api/types'
import { formatTaskDate, isTaskOverdue } from '../utils/taskDates'
import { DeleteTaskButton } from './DeleteTaskButton'
import { ReadOnlyBadge } from './ReadOnlyBadge'
import { priorityLabels, statusLabels } from './taskLabels'
import styles from './TaskTable.module.css'

export function TaskTable({ tasks, today }: { tasks: readonly Task[]; today: string }) {
  const hasEditableTasks = tasks.some((task) => !task.read_only)

  return (
    <Table.ScrollContainer minWidth={hasEditableTasks ? '56rem' : '48rem'}>
      <Table aria-label="Tasks" className={styles.table} data-sample-only={!hasEditableTasks || undefined} horizontalSpacing="lg" verticalSpacing="md">
        <Table.Thead className={styles.header}>
          <Table.Tr>
            <Table.Th scope="col">Task</Table.Th>
            <Table.Th scope="col">Status</Table.Th>
            <Table.Th scope="col">Priority</Table.Th>
            <Table.Th scope="col">Assignee</Table.Th>
            <Table.Th scope="col">Due</Table.Th>
            {hasEditableTasks && (
              <Table.Th scope="col" className={styles.actionsHeader}><VisuallyHidden>Actions</VisuallyHidden></Table.Th>
            )}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {tasks.map((task) => {
            const status = statusLabels[task.status]
            const priority = priorityLabels[task.priority]
            const overdue = isTaskOverdue(task, today)
            const taskPath = `/tasks/${encodeURIComponent(task.id)}`

            return (
              <Table.Tr key={task.id}>
                <Table.Td>
                  <Group gap="xs">
                    <Link className={styles.taskLink} to={taskPath}>
                      {task.title}
                    </Link>
                    {task.read_only && <ReadOnlyBadge />}
                  </Group>
                </Table.Td>
                <Table.Td>
                  <Badge variant="light" color={status.color} tt="none">{status.label}</Badge>
                </Table.Td>
                <Table.Td>
                  <Badge variant="light" color={priority.color} tt="none">
                    {task.priority === 'urgent' ? '⚠ Urgent' : priority.label}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Group gap="xs" wrap="nowrap">
                    <Avatar aria-hidden="true" color="tide" name={task.user?.name} size={24}>
                      {task.user ? undefined : '–'}
                    </Avatar>
                    <Text size="sm" className={styles.assigneeName}>{task.user?.name ?? 'Unassigned'}</Text>
                  </Group>
                </Table.Td>
                <Table.Td>
                  <Text size="sm" c={overdue ? 'var(--mantine-color-red-text)' : undefined} fw={overdue ? 600 : undefined}>
                    {overdue && 'Overdue · '}
                    {task.due_on
                      ? <time dateTime={task.due_on}>{formatTaskDate(task.due_on)}</time>
                      : 'No due date'}
                  </Text>
                </Table.Td>
                {hasEditableTasks && (
                  <Table.Td className={styles.actionsCell}>
                    {!task.read_only && (
                      <Group gap="xs" wrap="nowrap">
                        <Link aria-label={`Edit ${task.title}`} className={styles.actionLink} to={`${taskPath}?edit=1`}>
                          Edit
                        </Link>
                        <DeleteTaskButton key={task.id} task={task} compact />
                      </Group>
                    )}
                  </Table.Td>
                )}
              </Table.Tr>
            )
          })}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  )
}
