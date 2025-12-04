
import React from 'react'

const actions = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] }
]

export function fetchAutomations(){
  return new Promise(resolve => setTimeout(()=>resolve(actions), 200))
}

// simulate: very simple topological-like execution
export function simulateWorkflow(workflow){
  // workflow: { nodes: [], edges: [] }
  const nodeMap = Object.fromEntries(workflow.nodes.map(n=>[n.id,n]))
  const outMap = {}
  workflow.edges.forEach(e=>{
    outMap[e.source] = outMap[e.source] || []
    outMap[e.source].push(e.target)
  })
  const start = workflow.nodes.find(n => n.data?.nodeType === 'start')
  if(!start) return Promise.resolve({ ok:false, error: 'No start node' })
  const log=[]
  let cur = start.id
  const visited = new Set()
  while(cur && !visited.has(cur)){
    visited.add(cur)
    const node = nodeMap[cur]
    log.push({ id:cur, title: node.data?.title || node.data?.label || node.id, type: node.data?.nodeType })
    const outs = outMap[cur] || []
    cur = outs[0]
  }
  if(visited.size === workflow.nodes.length){
    return Promise.resolve({ ok:true, log })
  }else{
    return Promise.resolve({ ok:true, log, warning: 'Some nodes unreachable or cycle detected' })
  }
}

export const ApiProvider = ({children}) => <>{children}</>
