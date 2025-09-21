import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function ThemeLightDark() {
    const result = useSelector((data: any) => {
        console.log("66", data);
        return data.changeThemeColor.darkMode
    })

    const dispatch = useDispatch();
    const handleChangeColor = () => {
        dispatch(
            {
                type:"CHANGE_THEME",
            }
        )
    }
    return (
        <div style={{ width: "300px", height: "200px", backgroundColor: result ? "black" : "white", }}>
            <div style={{display: "flex"}}>
                <input type="checkbox" onChange={handleChangeColor} checked={result}/>
                <p style={{color: result ? "white" : "black",}}>{result ? "Tối" : "Sáng"}</p>
            </div>
        </div>
    )
}
