import React,{useState} from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import UserCard from './UserCard'
import { useDispatch } from 'react-redux'
import { addUser } from '../utils/userSlice'

const EditProfile = ({user}) => {

    const dispatch = useDispatch()

    const [firstName, setFirstName] = useState(user.firstName)
    const [lastName, setLastName] = useState(user.lastName)
    const [photoUrl, setPhotoUrl] = useState(user.photoUrl)
    const [age, setAge] = useState(user.age)
    const [gender, setGender] = useState(user.gender? user.gender : '')
    const [description, setDescription] = useState(user.description)
    const [skills, setSkills] = useState([])

    const [isVisible, setIsVisible] = useState(false)

    const handleSave = async()=>{
        try {
           const response = await axios.patch(BASE_URL+'/profile/edit',
                {firstName, lastName, age, gender, description, photoUrl},
                {withCredentials: true}
            ) 
            console.log(response)
            dispatch(addUser(response.data))
            setIsVisible(true)
            setTimeout(()=>{
                setIsVisible(false)
            },2000)

        } catch (error) {
            console.log(error.message)
        }
        
    }
  return (
    <>
   <div
        className={`alert alert-success flex justify-center w-fit fixed top-16 left-3/7 ${
            isVisible
            ? "opacity-100 translate-y-0 visible transition-transform duration-300 ease-out"
            : "opacity-0 -translate-y-24 invisible pointer-events-none transition-[opacity,transform] duration-300 ease-out [&]:[transition-delay:0ms,300ms] [&]:[transition-duration:300ms,0ms]"
        }`}
    >
        <span>Data Updated Successfully</span>
    </div>
    <div className='flex gap-1 w-fit mx-auto'>
        <div className="card card-border bg-base-300 w-120 p-5 mt-20">
            <h1 className="card-title text-xl justify-center">Edit Profile</h1>
            <div className="card-body">
                <fieldset className="fieldset">
                    <label className="label" htmlFor="firstname">First Name</label>
                    <input type="text" id="firstname" className="input w-full mb-2"
                        value={firstName}
                        onChange={(e)=>{setFirstName(e.target.value)}}
                    />
                    <label className="label" htmlFor="lastname">Last Name</label>
                    <input type="text" id="lastname" className="input w-full mb-2" 
                        value={lastName}
                        onChange={(e)=>{setLastName(e.target.value)}}
                    />
                    <label className="label" htmlFor="photourl">Photo URL</label>
                    <input type="text" id="photourl" name="photourl" className="input w-full mb-2" 
                        value={photoUrl}
                        onChange={(e)=>{setPhotoUrl(e.target.value)}}
                    />
                    <div className="flex gap-2">
                        <div>
                            <label className="label mb-1.5" htmlFor="age">Age</label>
                            <input type="text" id="age" className="input w-full mb-2" 
                                value={age}
                                onChange={(e)=>{setAge(e.target.value)}}
                            />
                        </div>
                        <div className='w-full'>
                            <label className="label mb-1.5" htmlFor="gender">Gender</label>
                            <select id="gender" name="gender" value={gender}  onChange={(e) => setGender(e.target.value)} className="select w-full">
                                <option disabled={true} value="">Select your Gender</option>
                                <option value='male'>Male</option>
                                <option value='female'>Female</option>
                                <option value='others'>Others</option>
                            </select>
                        </div>
                    </div>
                    <label className="label" htmlFor="description">About</label>
                    <textarea className="textarea w-full" name="description" onChange={(e)=>{setDescription(e.target.value)}} value={description}></textarea>
                    
                </fieldset>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary w-full mt-4" onClick={handleSave}>Save Profile</button>
                </div>
            </div>
        </div>

        <UserCard user={{firstName, lastName, age, gender, description, photoUrl}}/>
    </div>
    </>
  )
}

export default EditProfile