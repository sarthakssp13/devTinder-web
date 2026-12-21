import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Body from './Components/Body'
import Login from './Components/Login'
import Profile from './Components/Profile'
import { Provider } from 'react-redux'
import appStore from './utils/appStore'
import Feed from './Components/Feed'
import Connections from './Components/Connections'
import ConnectionRequests from './Components/ConnectionRequests'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={appStore}>
      <BrowserRouter basename='/'>
        <Routes>
          <Route path='/' element={<Body/>}>
            <Route path='/' element={<Feed/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/profile' element={<Profile/>} />
            <Route path='/connections' element={<Connections/>} />
            <Route path='/connection-requests' element={<ConnectionRequests/>} />
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <Navbar></Navbar>
      <h1>Hello World</h1> */}
    </Provider>
  )
}

export default App
