import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function Couter() {
    const result: any = useSelector((data) => {
        console.log("data", data);
        return data
    })

    const dispatch = useDispatch();
    const increase = () => {
        dispatch(
            {
                type: "INCREASE",
                payload:3
            }
        )
    }
    const decrease=()=>{
        dispatch(
            {
                type:"DECREASE",
                payload:3
            }
        )
    }

    return (
        <div>
            <h1>Ứng dụng đếm số</h1>
            <p>Giá trị biến đếm counter: {result.counter.counter}</p>
            <button onClick={increase}>Tăng</button>
            <button onClick={decrease}>Giảm</button>
        </div>
    )
}
