import React from 'react'
import {Box} from "@mui/material"
import { useState } from 'react'
import Cards from './Cards'
import AddTask from './AddTask'
import EditFun from './EditFun'

function Todos() {

    const [data,setData] = useState([
        "Html is markup language",
        "css for styling components",
        "javascript in dynamic action in components",
        "react is best for response design"
    ])

    const [editId,setEditId] = useState(-1)
    

    const display =(id)=>{
      const filterdata =  data.filter((item,index)=>{
        if(index === id ) return false;

        return true;
    })
        setData(filterdata)
    } 

    const editfun =(value,id)=>{
        
       const edit = data.map((item, i) => (i === id ? value : item));
       setData(edit)
    }

    const addToList =(task)=>{
      // let arr =[...data]
      // arr.push(task)
      // setData(arr)
      // console.log(task)
      setData(prev=>[...prev,task])
    }

    const updatefun=(id)=>{
      console.log("id",id)
      setEditId(id)
      
    }

    const updateEdit=(task)=>{
      
      if(task === ""){
        console.log("eamty")
      }
      else{

      setData(prev=>prev.map((item,ind)=>
        (ind !== editId?item:task)
    ))}
       setEditId(-1)
       return "";
    }

    const show = data.map((item,ind)=> {
        return <Cards key={ind} item={item} delfun ={display} editfun={editfun} id ={ind} editupdate ={updatefun}/>
    })

    

  return (
    <Box sx={{padding:2 ,color:"white",textTransform :"capitalize"}}>
      <AddTask  addtolist ={addToList}/>
    <Box sx={{border:"2px solid orange",padding:"10px",borderRadius:2}}>
      {data.length > 0 ?show:"there is not data"}
      
    </Box>
    {editId !== -1 && <EditFun editval={updateEdit} editdata={data[editId]}/>}
    </Box>
  )
}

export default Todos
