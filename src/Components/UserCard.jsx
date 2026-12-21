import axios from 'axios'
import React from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { removeUserFromFeed } from '../utils/feedSlice'

const UserCard = ({ user, className = '' }) => {
    const dispatch = useDispatch()
    const {_id, firstName, lastName, age, gender, photoUrl, skills, description } = user

    // skills can be an array or a comma-separated string
    const skillList = Array.isArray(skills)
        ? skills
        : (skills || '').split(',').map((s) => s.trim()).filter(Boolean)

    const initials = `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase()

    const sendRequest = async(status,userId)=>{
        dispatch(removeUserFromFeed(userId))
        const res = await axios.post(BASE_URL+'/request/send/'+status+'/'+userId,
            {},
            {withCredentials:true}
        )
    }

    return (
        <div
            className={`w-96 mt-20 rounded-3xl px-6 py-8 text-center text-white shadow-xl
            bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 ${className}`}
        >
            {/* Avatar */}
            {photoUrl ? (
                <img
                    src={photoUrl}
                    alt={`${firstName} ${lastName}`}
                    className="mx-auto mb-4 h-32 w-32 rounded-full border-[3px] border-white/60 object-cover"
                />
            ) : (
                <div className="mx-auto mb-4 grid h-32 w-32 place-items-center rounded-full border-[3px] border-white/60 bg-white/25 text-3xl font-bold">
                    {initials}
                </div>
            )}

            <h2 className="text-2xl font-bold">{firstName + ' ' + lastName}</h2>
            {age && gender && (
                <p className="mt-0.5 mb-4 text-sm capitalize text-white/85">
                    {age + ' · ' + gender}
                </p>
            )}

            {description && (
                <p className="mb-4 rounded-2xl bg-white/15 p-3 text-sm leading-relaxed backdrop-blur-sm">
                    {description}
                </p>
            )}

            {skillList.length > 0 && (
                <div className="mb-5 flex flex-wrap justify-center gap-1.5">
                    {skillList.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full bg-white/20 px-3 py-0.5 text-xs"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            )}

            <div className="flex gap-3">
                <button className="btn flex-1 rounded-xl border-0 bg-white/20 text-white hover:bg-white/30" onClick={()=>{sendRequest('interested',_id)}}>
                    Ignore
                </button>
                <button className="btn flex-1 rounded-xl border-0 bg-white text-purple-600 hover:bg-white/90"  onClick={()=>{sendRequest('ignored',_id)}}>
                    Interested
                </button>
            </div>
        </div>
    )
}

export default UserCard