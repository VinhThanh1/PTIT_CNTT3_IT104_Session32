import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

export default function Login() {
    const [userLogin, setUserLogin] = useState({
        email: "",
        password: "",
    });

    const result: any = useSelector((data: any) => {
        console.log("77", data);
        return data
    })

    const dispatch = useDispatch()

    useEffect(() => {
        if (result.userEx07) {
            setUserLogin({
                email: result.userEx07.email,
                password: result.userEx07.password
            });
        }
    }, [result.userEx07]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUserLogin({ ...userLogin, [name]: value })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (userLogin.email===result.userEx07.email &&
            userLogin.password === result.userEx07.password
        ) {
            dispatch(
                {
                    type: "LOGIN",
                    payload: userLogin
                }
            );
            alert("Đăng nhập thành cônng");
            console.log("Thông tin người đăng nhập:", userLogin);
            
        }else{
            alert("Không đúng tài khoản mật khẩu")
        }
    }


    return (
        <div>
            <div>
                <h1>Đăng nhập</h1>
                <form action="" onSubmit={handleSubmit}>
                    <input type="text" placeholder='Nhập email...' value={userLogin.email} onChange={handleChange} name="email" /><br />
                    <input type="text" placeholder='Nhập mật khẩu...' value={userLogin.password} onChange={handleChange} name="password" /><br />
                    <button>Đăng nhập</button>
                </form>
            </div>
        </div>
    )
}
