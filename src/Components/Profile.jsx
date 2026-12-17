import React from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  const loggedInUser = useSelector(store=>store.user)
  const navigate = useNavigate()
  if(!loggedInUser){
    navigate('/login')
  }
  
  return (
    <div>Profile</div>
  )
}

export default Profile