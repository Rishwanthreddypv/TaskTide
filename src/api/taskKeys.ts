export const taskListsKey = ['tasks', 'list'] as const
export const taskDetailKey = (id: string | undefined) => ['tasks', 'detail', id] as const
