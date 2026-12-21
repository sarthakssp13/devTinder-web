import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addConnections } from '../utils/connectionsSlice'

const Connections = () => {
    const dispatch = useDispatch()
    const receivedConnections = useSelector(store => store.connections)
    const fetchConnections = async () => {
        const connections = await axios.get(BASE_URL + '/user/connections', { withCredentials: true })
        dispatch(addConnections(connections.data.data))
    }
    useEffect(() => {
        fetchConnections()
    }, [])
    return (
        <div className='w-1/2 mx-auto mt-10'>
        <h1 className='font-bold text-2xl mb-10 text-center'>{receivedConnections && receivedConnections.length != 0 ? " Your Connections" : 'You do not have any connections yet'}</h1>
        <ul className="list bg-base-100 rounded-box shadow-md">
            <ul className="list bg-base-100 rounded-box shadow-md flex flex-col gap-2">
                {receivedConnections && receivedConnections.map((connection)=>{
                    return(
                        <li key={connection._id} className="flex items-center gap-4 rounded-2xl border border-base-300 bg-base-300 p-4">
                            <img
                                src={connection.photoUrl}
                                alt='Connection Image'
                                className="size-28 shrink-0 rounded-xl object-cover"
                            />

                            <div className="min-w-0 flex-1">
                                <h3 className="truncate text-[17px] font-semibold leading-snug">{connection.firstName+' '+connection.lastName}</h3>
                                {connection.age && connection.gender && (<p className="text-sm text-base-content/60">
                                {connection.age} · {connection.gender}
                                </p>)}
                                <p className="mt-1 text-sm leading-5 text-base-content/80 line-clamp-3">
                                {connection.description}
                                </p>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </ul>
        </div>
        
    )
}

export default Connections