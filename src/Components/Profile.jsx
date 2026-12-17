import React from 'react'
import { useSelector } from 'react-redux'
import EditProfile from './EditProfile'

const Profile = () => {
  const user = useSelector(store=>store.user) 
  return (
    <div>
      {user?.data && <EditProfile user={user.data}/>}
    </div>
  )
}

export default Profile