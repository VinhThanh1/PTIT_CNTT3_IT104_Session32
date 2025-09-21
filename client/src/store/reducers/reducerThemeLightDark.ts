type Action = {
    type: string,
    payload: any,
}

const initialState = {
    darkMode: false
}



export const reducerThemeLightDark = (state = initialState, action: Action) => {
    switch (action.type) {
        case "CHANGE_THEME":
            
            return{...state, darkMode: !state.darkMode}
    
        default:
            return state
    }
}