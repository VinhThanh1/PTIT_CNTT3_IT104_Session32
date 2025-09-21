type Action={
    type: string,
    payload:any,
}

const initialState={
    company:"Rikkei Academy",
}

export const reducerChangeState=(state=initialState, action:Action)=>{
    switch (action.type) {
        case "CHANGE":
            return{...state, company:action.payload}
    
        default:
            return state
    }
}
