import logo from './assets/logo.png'
import { TodoListGrid } from './components/TodoListGrid/TodoListGrid'

function App() {
  return (
    <>
      <main style={{ backgroundColor: "#121212", minHeight: "100vh" }}>
        <image scale={logo} />
        <TodoListGrid />
      </main>
    </>
  )
}

export default App
