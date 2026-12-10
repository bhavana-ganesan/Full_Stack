import React from 'react'
import { useReducer } from 'react';
import {Button} from '@/components/ui/button'

const Reduce = (state,action) => {
    switch(action.type){
        case"INC":
          return{count:state.count+1};
        case "DEC":
            return{count:state.count-1};
        case "RESET":
            return{count:0} ;
        default  :
        return state;   
    }
}
const Reducer=()=>{
    const[state,dispatch]=useReducer(Reduce,{count:0});
  return (
    <div><h1>Count:{state.count}</h1>
    <Button variant="destructive" onClick={()=>dispatch({type:"INC"})}>+</Button>
    <Button variant="secondary" onClick={()=>dispatch({type:"RESET"})}>🔃</Button>
    <Button variant="ghost" onClick={()=>dispatch({type:"DEC"})}>-</Button>
    </div>
  )
}

export default Reducer