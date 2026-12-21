import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { removeUser } from '../utils/userSlice'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { removeFeed } from '../utils/feedSlice'
import { removeAllConnections } from '../utils/connectionRequestSlice'
import { removeConnections } from '../utils/connectionsSlice'

const Navbar = () => {
  const userData = useSelector((store)=>store.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleLogout = async()=>{
    try {
      await axios.post(BASE_URL+'/logout',{},{withCredentials:true})
      dispatch(removeUser())
      dispatch(removeFeed())
      dispatch(removeConnections())
      dispatch(removeAllConnections())
      navigate('/login')
    } catch (error) {
      console.error(error.toJSON())
    }
    
  }
  return (
    <>
    <div className="navbar bg-base-300 shadow-sm">
        <div className="flex-1">
          <Link to='/' className="btn btn-ghost text-xl">🧑‍💻 DevTinder</Link>
        </div>

         {userData?.data && (<div className="flex gap-2 items-center">
          <h2>Welcome {userData.data.firstName}</h2>
          <div className="dropdown dropdown-end mx-4">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt="photoUrl"
                  src={userData.data.photoUrl} />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-300 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <Link to={'/profile'} className="justify-between">
                  Profile
                </Link>
              </li>
              <li><Link to='/connections'>Connections</Link></li>
              <li><Link to='/connection-requests'>Connection Requests</Link></li>
              <li><a onClick={handleLogout}>Logout</a></li>
            </ul>
          </div>
        </div>)}
      </div>
    </>
  )
}

export default Navbar