import { Box, Button, Grid, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";

function Cards({ item, id, delfun,editupdate }) {

    const [val , setval] = useState("")
    const [status,setStatus] = useState(true)
    console.log("val",val)

    // useEffect(()=>{
    //     if(val !== "")
    //     {
    //         editfun(val,id)
    //     }
    // },[status])

  return (
    <Box sx={{ border: "2px solid black",borderRadius:2, margin:2, padding:"10px" ,backgroundColor:"rgb(55,250,10 ,0.7)"}}>
     
         <Stack
          direction={'row'}
           sx={{
    justifyContent: "space-between",   
  }}>
      
      
        {status ?<Typography sx={{fontSize:"20px"}}>{item}</Typography>:""}
   
      
        <Box sx={{display:"flex", gap:"20px"}}>
          {/* {status ?<Button variant="contained" onClick={()=>setStatus(false)}>Edit</Button>:<Button variant="contained" onClick={()=>setStatus(true)}>done</Button>} */}
          <Button variant="contained" onClick={()=>editupdate(id)}>Edit</Button>
          <Button variant="outlined" sx={{backgroundColor:"#ccc0c0"}} onClick={() => delfun(id)}>Delete</Button>
         </Box>


        </Stack>
  
    </Box>
  );
}

export default Cards;
