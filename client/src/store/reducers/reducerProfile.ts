type Action={
    type:string,
    action:any
}

const initialState = {
    id: 1,
    name:"Bàng Trọng Tú",
    gender:"Nam",
    date:"21/01/2005",
    address:"Cao Bằng"
}

export const reducerProfile = (state=initialState, action:Action) => {
    switch (action.type) {
        case "value":

            break;

        default:
            return state
    }
}