import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useNavigate } from 'react-router-dom'
import { BASE_URL } from '../utils/constants'

const Login = () => {
    const [emailId, setEmailId] = useState('sarthak@gmail.com')
    const [password, setPassword] = useState('Sarthak@123')
    const [error, setError] = useState('')
    const dispatch = useDispatch()
    const navigate =useNavigate()

    const handlelogin = async ()=>{
        setError('')
        try{
            const response = await axios.post(`${BASE_URL}/login`,{
                emailId,
                password
            },
            {
                withCredentials: true
            })
            dispatch(addUser(response.data))
            return navigate('/')
        }
        catch(err){
            setError(err.response.data.ERROR)
            console.log(err.response)

        }
        
    }
    return (
        <div className="card card-border bg-base-300 w-120 mx-auto mt-40 p-5">
            <div className="card-body">
                <fieldset className="fieldset">
                    <label className="label" htmlFor="email">Email</label>
                    <input type="email" id="email" className="input w-full"
                        value={emailId}
                        onChange={(e)=>{setEmailId(e.target.value)}}
                    />
                    <label className="label" htmlFor="password">Password</label>
                    <input type="password" id="password" className="input w-full" 
                        value={password}
                        onChange={(e)=>{setPassword(e.target.value)}}
                    />
                    <p className='text-sm font-bold text-orange-700'>{error}</p>
                </fieldset>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary w-full mt-4" onClick={handlelogin}>Login</button>
                </div>
            </div>
        </div>
    )
}

export default Login