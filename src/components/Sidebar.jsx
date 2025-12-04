import React from 'react'
import { useStore } from '../store'

function uid(prefix='n'){ return prefix + '-' + Math.random().toString(36).slice(2,9) }

export default function Sidebar(){
  const addNode = useStore(s => s.addNode)
  const nodes = useStore(s => s.nodes)

  const handleAdd = (type) => {
    const id = uid(type)
    const x = 100 + (nodes.length * 40) % 600
    const y = 80 + (nodes.length * 30) % 400
    let data = { label: type, nodeType: type }
    if(type === 'task') data = { ...data, title: 'New Task', description: '', assignee: '', dueDate: '' }
    if(type === 'approval') data = { ...data, title: 'Approval', approverRole: 'Manager', threshold: 0 }
    if(type === 'automated') data = { ...data, title: 'Automated Step', action: '' }
    if(type === 'start') data = { ...data, title: 'Start Workflow', metadata: {} }
    if(type === 'end') data = { ...data, message: 'Done', summary: false }
    addNode({ id, position: { x, y }, data })
  }

  return (
    <aside className="sidebar">
      <div className="header">HR Workflow Designer</div>
      <div className="small">Add nodes to the canvas. Select a node to edit details on the right.</div>
      <hr />
      <div style={{marginTop:10}}>
        <div><strong>Nodes</strong></div>
        <div style={{display:'grid',gap:6,marginTop:8}}>
          <button onClick={()=>handleAdd('start')}>Add Start</button>
          <button onClick={()=>handleAdd('task')}>Add Task</button>
          <button onClick={()=>handleAdd('approval')}>Add Approval</button>
          <button onClick={()=>handleAdd('automated')}>Add Automated Step</button>
          <button onClick={()=>handleAdd('end')}>Add End</button>
        </div>
      </div>
      <hr />
      <div style={{marginTop:10}}>
        <button onClick={()=>alert('To continue: connect nodes by clicking and dragging from node handles. This is a prototype.')}>Help</button>
      </div>
    </aside>
  )
}
