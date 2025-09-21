import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function RandomNumber() {
  const result: any = useSelector((data: any) => {
    console.log("44", data);
    return data.randomNumber.number
  })

  const dispatch = useDispatch();

  const handleRandom = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    dispatch(
      {
        type: "RANDOM",
        payload: randomNum,
      }
    )
  }

  return (
    <div>
      <p>[{result.toString()}]</p>
      <button onClick={handleRandom}>Generate Random Number</button>
    </div>
  )
}
