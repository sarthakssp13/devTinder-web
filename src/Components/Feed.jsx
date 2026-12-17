import axios from 'axios'
import React,{useEffect} from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed } from '../utils/feedSlice'
import UserCard from './UserCard'

const Feed = () => {
  const feed = useSelector(state=>state.feed)
  const dispatch = useDispatch()
  const getFeed = async()=>{
    try {
      const response = await axios.get(BASE_URL+'/user/feed',{withCredentials: true})
      dispatch(addFeed(response.data))
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    if(!feed){
      getFeed()
    }
  }, [])
  
  return feed && (
    <UserCard user={feed.data[0]} className='mx-auto'/>
  )
}

export default Feed