import React from 'react'
import { useSelector } from 'react-redux'

export default function Student() {
    const result:any = useSelector((student)=>{
        console.log("student", student);
        return student
    })

    return (
        <div>
            <h1>QUẢN LÝ SINH VIÊN</h1>
            <button>Thêm sinh viên</button>
            {result.users.users.map((item:any, index:number)=>{
                return (
                    <p key={index}>Tên sinh viên: {item.name}</p>
                )
            })}
        </div>
    )
}

