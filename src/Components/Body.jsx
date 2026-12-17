import React,{useEffect} from 'react'
import Navbar from './Navbar'
import { Outlet, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { addUser } from '../utils/userSlice'

const Body = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(store=>store.user)

  const fetchUserData = async()=>{
    try {
      const userData = await axios.get(BASE_URL+'/profile/view',{
        withCredentials: true
      })
      dispatch(addUser(userData.data))
    } catch (error) {
      if(error.status === 401){
        navigate('/login')
      }
      console.error(error.toJSON())
    }
  }

  useEffect(() => {
    if(!user)
      fetchUserData()
  }, [])
  

  return (
    <>
    <Navbar></Navbar>
    <Outlet/>
    <Footer></Footer>
    </>
  )
}

export default Body