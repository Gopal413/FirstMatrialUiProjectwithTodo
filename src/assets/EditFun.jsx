import { Box, Typography,Grid,TextField,Button } from '@mui/material'
import React, { useState } from 'react'

function EditFun({editdata,editval}) {

    console.log("editdata",editdata)

   const [val,setVal] =  useState("")

    const HandleUpdate =(e)=>{
        e.preventDefault();
       
             editval(val)
       
       
        
    }

  return (
    <Box sx={{position:"absolute",top:"0",left:"0",backdropFilter:"blur(10px)", width:"100%",height:"100vh",display:"flex",justifyContent:"center",alignItems:"center"}}>
      
      <Box spacing={2} sx={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",textAlign:"center", backgroundColor:"white",padding:"10px" }}>
        <Typography variant="h3" color="initial"> Edit Text</Typography>
        <Grid container component="form" onSubmit={HandleUpdate}
            sx={{padding:"10px", gap:"10px"}}
        >
            <Grid size={12}>
                <TextField 
                id="filled-basic" label="Filled" fullWidth variant="filled" sx={{backgroundColor:"rgb(0,255,0,0.1)",color:"red"}} 
                value={val === ""?editdata:val}
                onChange={(e)=>setVal(e.target.value)}
                 />
            </Grid>
            <Grid size ={12} sx={{alignItems:"center"}}>
                <Button type='submit'
                fullWidth
                sx={{border:"2px solid black"}}
                >submit</Button>
            </Grid>
        </Grid>
      </Box>
    </Box>
  )
}

export default EditFun
