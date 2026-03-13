import Calculator from './components/Calculator'
import Background from './components/Background'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Background />
      <main className="app__center">
        <p className="app__label">CALC — SYS v2.6</p>
        <Calculator />
        <p className="app__footer">© 2026 · NEURAL CALC SYSTEMS</p>
      </main>
    </div>
  )
}
