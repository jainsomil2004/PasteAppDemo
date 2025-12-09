import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  pastes: localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {

      const paste = action.payload;

      //adding a check if paste title already exists
      //const isExists = state.pastes.includes(paste.title);
      const isExists = state.pastes.some(
    (p) => p.title.trim().toLowerCase() === paste.title.trim().toLowerCase()
  );
      if(isExists){
        toast.error("Paste Already Exists");
        return;
      }
      state.pastes.push(paste)
      localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully")
    },
    updateToPastes: (state,action) => {

        const paste = action.payload;
        const index = state.pastes.findIndex((item) => item._id === paste._id);

        if(index >= 0){
            state.pastes[index]=paste;
            localStorage.setItem("pastes",JSON.stringify(state.pastes));
            toast.success("Paste Updated Successfully");
        }
      
    },
    resetAllPastes: (state, action) => {
        state.pastes=[];
        localStorage.removeItem("pastes");
      
    },
    removeFromPastes: (state,action) => {
        const pasteId = action.payload;
        const index = state.pastes.findIndex((item) => item._id === pasteId);
        console.log(pasteId)
        //console.log(index)
        console.log(state.pastes.map(item => item._id));
        if(index >= 0 ){
            state.pastes.splice(index,1);
            console.log(state.pastes)
            localStorage.setItem("pastes",JSON.stringify(state.pastes));
            toast.success("Paste deleted Successfully")
        }
    }
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes,removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer