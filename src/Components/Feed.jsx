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
      dispatch(addFeed(response.data.data))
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
    feed.length === 0 ? (<h1 className='text-lg my-10 text-center'>No More Available Users as of Now</h1>)
      : (<UserCard user={feed[0]} className='mx-auto'/>)
  )
}

export default Feed