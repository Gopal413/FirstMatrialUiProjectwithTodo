import React from 'react'
import Todos from './assets/Todos'
import { Box, Typography } from '@mui/material'

function App() {
  return (
    <Box >
      <Typography variant='h2' sx={{textAlign:"center",textDecoration: 'underline',color:"#2df60a"}}>Simple Todos</Typography>
        <Todos/>
    </Box>
  )
}

export default App
