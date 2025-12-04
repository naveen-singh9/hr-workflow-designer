import React from 'react'
import WorkflowCanvas from './components/WorkflowCanvas'
import Sidebar from './components/Sidebar'
import NodeFormPanel from './components/NodeFormPanel'
import { ApiProvider } from './api/mockApi'
import SimulatePanel from './components/SimulatePanel'
import { useStore } from './store'

export default function App() {
  const selectedNode = useStore(s => s.selectedNode)
  return (
    <ApiProvider>
      <div className="app-shell">
        <Sidebar />
        <main className="canvas-area">
          <WorkflowCanvas />
        </main>
        <aside className="right-panel">
          <NodeFormPanel node={selectedNode} />
          <hr />
          <SimulatePanel />
        </aside>
      </div>
    </ApiProvider>
  )
}
