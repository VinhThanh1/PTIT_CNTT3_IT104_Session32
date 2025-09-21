import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function CounterEx03() {
    const result: any = useSelector((data: any) => {
        console.log("33", data);
        return data.counterEx03.counter
    })

    const dispatch = useDispatch();
    const handleUp = () => {
        dispatch(
            {
                type:"UP",
            }
        )
    }

    const handleDown = () => {
        dispatch(
            {
                type:"DOWN",
            }
        )
    }

    return (
        <div>
            <p>Số đếm hiện tại: {result}</p>
            <button onClick={handleUp}>Tăng</button>
            <button onClick={handleDown}>Giảm</button>
        </div>
    )
}
