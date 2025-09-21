type Action={
    type:string,
    action:any
}

const initialState={
    users:[
        {
            id: 1,
            name: "Nguyễn Văn A",
            gender:"Nam",
            date:"20/11/2023",
            address:"Thanh Xuân, Hà Nội",
        },
        {
            id: 2,
            name: "Nguyễn Thị B",
            gender:"Nữ",
            date:"20/11/2023",
            address:"Cầu Giấy, Hà Nội",
        }
    ]
}

export const reducerUserEx02 = (state=initialState, action:Action) => {
    switch (action.type) {
        case "value":
            
            break;
    
        default:
            return state
    }
}