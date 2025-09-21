import React from 'react'
import { useSelector } from 'react-redux'

export default function ListPost() {
    const result:any = useSelector((data:any)=>{
        console.log("22", data);
        return data.usersEx02.users
    })
  return (
    <div>
      <table border={1}>
        <thead>
            <tr>
                <th>Id</th>
                <th>Tên</th>
                <th>Giới tính</th>
                <th>Ngày sinh</th>
                <th>Địa chỉ</th>
                <th>Chức năng</th>
            </tr>
        </thead>
        <tbody>
            {result.map((item:any, index:number)=>{
                return(
                    <tr key={index}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.gender}</td>
                        <td>{item.date}</td>
                        <td>{item.address}</td>
                        <td>
                            <button>Sửa</button>
                            <button>Xóa</button>
                        </td>
                    </tr>
                )
            })}
        </tbody>
      </table>
    </div>
  )
}
