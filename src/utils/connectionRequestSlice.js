import { createSlice } from "@reduxjs/toolkit";

const connectionRequestSlice = createSlice({
    name: "ConnectionRequest",
    initialState: null,
    reducers: {
        addConnectionRequests: (state,action)=>{
            return action.payload
        },
        removeConnectionRequest: (state,action)=>{
            const newArr = state.filter((request)=>request._id != action.payload)
            return newArr
        },
        removeAllConnections: (state,action)=>null
    }
})

export const {addConnectionRequests,removeConnectionRequest,removeAllConnections} = connectionRequestSlice.actions
export default connectionRequestSlice.reducer