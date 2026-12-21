import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addConnectionRequests, removeConnectionRequest } from '../utils/connectionRequestSlice'

const ConnectionRequests = () => {
    const dispatch = useDispatch()
    const receivedConnectionRequests = useSelector(store=>store.connectionRequests)
    console.log(receivedConnectionRequests)
    const fetchConnectionRequests = async()=>{
        try {
            const connectionRequests = await axios.get(BASE_URL+'/user/requests/received',{withCredentials: true})
            dispatch(addConnectionRequests(connectionRequests.data.data))
        } catch (error) {
            console.error(error.toJSON())
        }
       
    }

    const reviewRequest = async(status,requestId)=>{
        const res = await axios.post(BASE_URL+'/request/review/'+status+'/'+requestId,{},{withCredentials:true})
        dispatch(removeConnectionRequest(requestId))
    } 

    useEffect(()=>{
        fetchConnectionRequests()
    },[])
  return (
    <div className='w-1/2 min-w-[600px] text-center mx-auto mt-10'>
        <h1 className='text-bold text-2xl mb-10'>{receivedConnectionRequests ? 'Connection Requests for you' : 'No Connection Requests Pending'}</h1>
        <ul>
            {receivedConnectionRequests && receivedConnectionRequests.map(connectionRequest=>(
                <li key={connectionRequest._id} className="flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-4">
                    <img
                        src={connectionRequest.fromUserId.photoUrl}
                        alt='Photo'
                        className="size-28 shrink-0 rounded-xl object-cover"
                    />

                    <div className="min-w-0 flex-1">
                        <h3 className="truncate text-[17px] font-semibold leading-snug">{connectionRequest.fromUserId.firstName+' '+connectionRequest.fromUserId.lastName}</h3>
                        {connectionRequest.fromUserId.age && connectionRequest.fromUserId.gender && (<p className="text-sm text-base-content/60">
                        {connectionRequest.fromUserId.age} · {connectionRequest.fromUserId.gender}
                        </p>)}
                        <p className="mt-1 text-sm leading-5 text-base-content/80 line-clamp-3">
                        {connectionRequest.fromUserId.description}
                        </p>
                    </div>

                    <div className="flex shrink-0 flex-col gap-2">
                        <button className="btn btn-primary w-24" onClick={()=> reviewRequest('accepted',connectionRequest._id)}>
                        Accept
                        </button>
                        <button className="btn btn-outline w-24" onClick={()=> reviewRequest('rejected',connectionRequest._id)}>
                        Reject
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ConnectionRequests