import React, { useState } from 'react'
import { useStore } from '../store'
import { simulateWorkflow } from '../api/mockApi'

export default function SimulatePanel(){
  const nodes = useStore(s => s.nodes)
  const edges = useStore(s => s.edges)
  const [log, setLog] = useState(null)
  const [running, setRunning] = useState(false)

  const run = async () => {
    setRunning(true)
    setLog(null)
    const wf = { nodes, edges }
    try{
      const res = await simulateWorkflow(wf)
      setLog(res)
    }catch(err){
      setLog({ ok:false, error: String(err) })
    }finally{ setRunning(false) }
  }

  return (
    <div style={{marginTop:10}}>
      <h4>Sandbox / Simulate</h4>
      <div style={{marginBottom:8}}>
        <button onClick={run} disabled={running}>{running ? 'Running...' : 'Simulate Workflow'}</button>
      </div>
      <div style={{fontSize:13}}>
        {log ? (
          log.ok ? (
            <div>
              <div><strong>Execution log</strong></div>
              <ol>
                {log.log.map(s=><li key={s.id}>{s.title} <span style={{color:'#666'}}>({s.type})</span></li>)}
              </ol>
              {log.warning && <div style={{color:'#a33'}}>Warning: {log.warning}</div>}
            </div>
          ) : (
            <div style={{color:'#a33'}}>Error: {log.error}</div>
          )
        ) : <div className="small">No run yet. Serializes current canvas and executes a linear simulation from Start node.</div>}
      </div>
    </div>
  )
}
