
import { useSelector } from 'react-redux'

export default function Profile() {
    const result:any = useSelector((data:any)=>{
        console.log("11",data);
        return data.profile
    })
    return (
        <div>
            <p><b>Thông tin cá nhân</b></p>
            <p>Id: {result.id}</p>
            <p>Họ và tên: {result.name}</p>
            <p>Giới tính: {result.gender}</p>
            <p>Ngày sinh: {result.date}</p>
            <p>Địa chỉ: {result.address}</p>
        </div>
    )
}
