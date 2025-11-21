import { Routes, Route } from "react-router-dom"
import { Example } from './pages/Example'

function App() {

  return (
    <div className='App'>
      <Routes>
        <Route path='/' element={<Example />} />
      </Routes>
    </div>
  )
}

export default App
