import { Alert, Button, Group, Modal, Stack, Text, UnstyledButton } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import type { Task } from '../api/types'
import { useDeleteTask } from '../api/useTasks'
import styles from './DeleteTaskButton.module.css'

type DeleteTaskButtonProps = {
  task: Pick<Task, 'id' | 'title' | 'read_only'>
  compact?: boolean
  onDeleted?: () => void
}

export function DeleteTaskButton({ task, compact, onDeleted }: DeleteTaskButtonProps) {
  const deletion = useDeleteTask(task)
  const [opened, { open, close }] = useDisclosure(false)

  if (task.read_only) return null

  function showConfirmation() {
    deletion.reset()
    open()
  }

  function closeConfirmation() {
    if (!deletion.isPending) close()
  }

  function confirmDelete() {
    if (deletion.isPending) return

    deletion.mutate(undefined, {
      onSuccess: () => {
        close()
        onDeleted?.()
      },
    })
  }

  return (
    <>
      {compact ? (
        <UnstyledButton
          aria-label={`Delete ${task.title}`}
          className={styles.compact}
          onClick={showConfirmation}
        >
          Delete
        </UnstyledButton>
      ) : (
        <Button variant="light" color="red" onClick={showConfirmation}>Delete task</Button>
      )}
      <Modal
        opened={opened}
        onClose={closeConfirmation}
        title="Delete task?"
        centered
        closeOnEscape={!deletion.isPending}
        closeOnClickOutside={!deletion.isPending}
        withCloseButton={!deletion.isPending}
      >
        <Stack>
          <Text size="sm">Delete “{task.title}”? This action is permanent.</Text>
          {deletion.isError && <Alert color="red">{deletion.error.message}</Alert>}
          <Group justify="flex-end">
            <Button data-autofocus variant="default" onClick={closeConfirmation} disabled={deletion.isPending}>
              Cancel
            </Button>
            <Button color="red" loading={deletion.isPending} onClick={confirmDelete}>Delete</Button>
          </Group>
        </Stack>
      </Modal>
    </>
  )
}
