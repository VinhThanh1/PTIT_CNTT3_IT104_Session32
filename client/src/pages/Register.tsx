import React, { useState } from 'react'
import { useDispatch } from 'react-redux';

export default function Register() {
    const [user, setUser] = useState(
        {
            email: "",
            password: "",
        }
    );
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value })
    }

    const dispatch = useDispatch()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch(
            {
                type:"REGISTER",
                payload:user
            }
        )
    }
    return (
        <div>
            <div>
                <h1>Đăng ký</h1>
                <form action="" onSubmit={handleSubmit}>
                    <input type="text" placeholder='Nhập email...' onChange={handleChange} name="email" /><br />
                    <input type="text" placeholder='Nhập mật khẩu...' onChange={handleChange} name="password" /><br />
                    <button>Đăng ký</button>
                </form>
            </div>
        </div>
    )
}
