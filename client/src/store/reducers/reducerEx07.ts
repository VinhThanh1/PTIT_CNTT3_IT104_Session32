type Action={
    type:string,
    payload:any,
}

interface Users{
    email:string,
    password:string,
    isLogin: boolean,
}

const initialState: Users={
    email:"",
    password:"",
    isLogin:false,
}

export const reducerEx07=(state=initialState, action:Action)=>{
    switch (action.type) {
        case "REGISTER":
            return{...state, 
                email: action.payload.email,
                password:action.payload.password
            };
        case "LOGIN":
            return {...state,
                isLogin:true
            }
        default:
            return state
    }
}   