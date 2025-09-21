import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function ChangeState() {
    const result:any = useSelector((data:any)=>{
        console.log("55", data);
        return data.changeState.company
    })

    const dispatch = useDispatch();

    const handleChange=()=>{
        dispatch(
            {
                type:"CHANGE",
                payload:"RikkeiSoft"
            }
        )
    }
    return (
        <div>
            <h3>{result}</h3>
            <button onClick={handleChange}>Change state</button>
        </div>
    )
}
