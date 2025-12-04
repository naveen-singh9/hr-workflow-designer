import React from 'react'
import { useStore } from '../store'

function Field({label, value, onChange, type='text'}) {
  return (
    <div style={{marginBottom:8}}>
      <label style={{display:'block',fontSize:13}}>{label}</label>
      <input value={value || ''} onChange={e=>onChange(e.target.value)} style={{width:'100%',padding:6}} type={type}/>
    </div>
  )
}

export default function NodeFormPanel({node}) {
  const updateNode = useStore(s => s.updateNode)
  const selectNode = useStore(s => s.selectNode)

  if(!node) return <div>Select a node to edit</div>

  const data = node.data || {}
  const save = (patch) => {
    updateNode(node.id, patch)
    // update selected node in store to keep the panel in sync
    selectNode({ ...node, data: { ...data, ...patch } })
  }

  switch(data.nodeType){
    case 'start':
      return (
        <div>
          <h3>Start Node</h3>
          <Field label="Title" value={data.title} onChange={(v)=>save({ title: v })}/>
        </div>
      )
    case 'task':
      return (
        <div>
          <h3>Task Node</h3>
          <Field label="Title (required)" value={data.title} onChange={(v)=>save({ title: v })}/>
          <Field label="Description" value={data.description} onChange={(v)=>save({ description: v })}/>
          <Field label="Assignee" value={data.assignee} onChange={(v)=>save({ assignee: v })}/>
          <Field label="Due date" value={data.dueDate} onChange={(v)=>save({ dueDate: v })}/>
        </div>
      )
    case 'approval':
      return (
        <div>
          <h3>Approval Node</h3>
          <Field label="Title" value={data.title} onChange={(v)=>save({ title: v })}/>
          <Field label="Approver Role" value={data.approverRole} onChange={(v)=>save({ approverRole: v })}/>
          <Field label="Auto-approve threshold" value={data.threshold} onChange={(v)=>save({ threshold: Number(v) })} type="number"/>
        </div>
      )
    case 'automated':
      return (
        <div>
          <h3>Automated Step</h3>
          <Field label="Title" value={data.title} onChange={(v)=>save({ title: v })}/>
          <div style={{marginTop:8}}>
            <label style={{display:'block',fontSize:13}}>Action</label>
            <select value={data.action || ''} onChange={(e)=>save({ action: e.target.value })} style={{width:'100%',padding:6}}>
              <option value="">-- choose --</option>
              <option value="send_email">Send Email</option>
              <option value="generate_doc">Generate Document</option>
            </select>
          </div>
        </div>
      )
    case 'end':
      return (
        <div>
          <h3>End Node</h3>
          <Field label="End message" value={data.message} onChange={(v)=>save({ message: v })}/>
          <div style={{marginTop:8}}>
            <label><input type="checkbox" checked={data.summary} onChange={(e)=>save({ summary: e.target.checked })}/> Show summary</label>
          </div>
        </div>
      )
    default:
      return <div>Unknown node type</div>
  }
}
