import { Board } from './canvas/Board';
import { usePlayStore } from './store/usePlayStore';

function App() {
  const intuitiveMode = usePlayStore((state) => state.intuitiveMode);
  const toggleIntuitiveMode = usePlayStore((state) => state.toggleIntuitiveMode)

  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      {/* Toggle modo pelota */}
      <header style={{display: 'flex', gap: '8px', padding: '8px'}}>
        <button
          type="button"
          onClick={toggleIntuitiveMode}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            backgroundColor: intuitiveMode ? '#f97316' : '#334155',
            color: '#ffffff',
            border: 'none',
            fontWeight: 'bold',
          }}
          >
            {intuitiveMode ? 'Modo pelota: ON' : 'Modo pelota: OFF'}
          </button>
        </header>

        <Board />
      </div>
  )
}

export default App;