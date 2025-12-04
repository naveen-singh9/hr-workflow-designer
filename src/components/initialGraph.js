export const initialNodes = [
  { id: 'start', type: 'input', position: { x: 50, y: 50 }, data: { label: 'Start', nodeType: 'start', title: 'Start Workflow', metadata: {} } },
  { id: 'task-1', position: { x: 300, y: 50 }, data: { label: 'Task', nodeType: 'task', title: 'Collect Documents', description: 'Collect ID and forms', assignee: '', dueDate: '' } },
  { id: 'approval-1', position: { x: 600, y: 50 }, data: { label: 'Approval', nodeType: 'approval', title: 'Manager Approval', approverRole: 'Manager', threshold: 0 } },
  { id: 'end', type: 'output', position: { x: 900, y: 50 }, data: { label: 'End', nodeType: 'end', message: 'Completed', summary: true } }
]

export const initialEdges = [
  { id: 'e1-2', source: 'start', target: 'task-1', animated: true },
  { id: 'e2-3', source: 'task-1', target: 'approval-1' },
  { id: 'e3-4', source: 'approval-1', target: 'end' }
]
