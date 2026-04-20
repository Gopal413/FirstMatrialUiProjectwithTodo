import { Alert, Box, Button, Grid, TextField } from '@mui/material'
import React, { useState } from 'react'

function AddTask({addtolist}) {
   const [val,setVal] = useState("")

   const HandleAdd =(e)=>{
    e.preventDefault();
    console.log("add",val)
    if(val.trim()!==""){
        setVal("")
     return addtolist(val)
    }
    
    return alert("please enter the task")
   }
   
  return (
    <Box sx={{marginBottom:"10px"}}>
        <Grid container component="form" onSubmit={HandleAdd} sx={{gap:"15px"}}>
            <Grid size={9.6} >
                <TextField 
                id="filled-basic" label="Filled" fullWidth variant="filled" sx={{backgroundColor:"rgb(0,255,0,0.1)",color:"red"}} 
                value={val}
                onChange={(e)=>setVal(e.target.value)}
                 />
            </Grid>
            <Grid size ={2} sx={{alignContent:"center"}}>
                <Button type='submit'
                fullWidth
                sx={{border:"2px solid black", height:"50px"}}
                >submit</Button>
            </Grid>
        </Grid>
      
    </Box>
  )
}

export default AddTask
