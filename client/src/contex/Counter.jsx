import { createContext,useState } from "react";

export const CounterCountex = createContext(null);

export const CounterProvider =(props)=>{
    const[count,setCount]=useState(7)
    return(
        <CounterCountex.Provider value={{count,setCount,name:"juned"}}>
            {props.children}
        </CounterCountex.Provider>
    )
}