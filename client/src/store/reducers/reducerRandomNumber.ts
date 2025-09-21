type Action={
    type:string,
    payload:any
}

const initialState={
    number:[],
}

export const reducerRandomNumber = (state=initialState, action:Action) => {
    switch (action.type) {
        case "RANDOM":   
            return{...state, number:[...state.number, action.payload]}
    
        default:
            return state
    }
}