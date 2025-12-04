import React, { useCallback, useEffect } from 'react'
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  applyEdgeChanges,
  applyNodeChanges,
  useNodesState,
  useEdgesState
} from 'react-flow-renderer'
import { useStore } from '../store'
import { initialNodes, initialEdges } from './initialGraph'

export default function WorkflowCanvas(){
  const store = useStore()
  // initialize store if empty
  useEffect(()=>{
    if(store.nodes.length === 0){
      store.setNodes(initialNodes)
      store.setEdges(initialEdges)
    }
  }, [])

  // local React Flow state mirrors store; keep in sync
  const [nodes, setNodes, onNodesChange] = useNodesState(store.nodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(store.edges)

  // when local nodes change, write back to store
  useEffect(()=>{ store.setNodes(nodes) }, [nodes])
  useEffect(()=>{ store.setEdges(edges) }, [edges])

  // when store changes externally (e.g., from form edits or sidebar), update react flow state
  useEffect(()=>{
    setNodes(store.nodes)
  }, [store.nodes])

  useEffect(()=>{
    setEdges(store.edges)
  }, [store.edges])

  const onConnect = useCallback((params) => {
    const edge = addEdge(params, edges)
    setEdges(edge)
    store.addEdge(edge)
  }, [edges])

  const onNodeClick = useCallback((e, node) => store.selectNode(node), [])

  return (
    <div style={{width:'100%', height:'100%'}}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={(changes)=>{ onNodesChange(changes); }}
        onEdgesChange={(changes)=>{ onEdgesChange(changes); }}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        fitView
      >
        <Background gap={16} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  )
}
