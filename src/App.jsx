import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import FindWork from './pages/FindWork'
import PostWork from './pages/PostWork'
import Profile from './pages/Profile'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/find-work' element={<FindWork />} />
        <Route path='/post-work' element={<PostWork />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
