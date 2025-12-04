import create from 'zustand'

function uid(prefix='n'){
  return prefix + '-' + Math.random().toString(36).slice(2,9)
}

export const useStore = create((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  selectNode: (node) => set({ selectedNode: node }),
  updateNode: (id, patch) => set(state => {
    const nodes = state.nodes.map(n => n.id === id ? { ...n, data: { ...n.data, ...patch } } : n)
    return { nodes }
  }),
  addNode: (node) => set(state => ({ nodes: [...state.nodes, node] })),
  addEdge: (edge) => set(state => ({ edges: [...state.edges, edge] }))
}))
