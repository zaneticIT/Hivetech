export type Status = 'todo' | 'inprogress' | 'done'

export interface Task {
  id: number
  title: string
  status: Status
}
