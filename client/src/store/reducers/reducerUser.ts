type Action = {
    type: string,
    action: any
}

const initialState = {
    users: [
        {
            id: 1,
            name: "Bàng Đệ Nhất",
            email: "nhat@gmail.com"
        },
        {
            id: 2,
            name: "Bàng Đệ Nhị",
            email: "nhi@gmail.com"
        },
        {
            id: 3,
            name: "Bàng Đệ Tam",
            email: "tam@gmail.com"
        },

    ]
}

export const reducerUser = (state = initialState, action: Action) => {
    switch (action.type) {
        case "ADD":
            console.log("add");
            
            
    
        default:
            return state;
    }
}