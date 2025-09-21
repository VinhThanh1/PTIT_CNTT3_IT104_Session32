type Action = {
    type: string,
    action: any
}

const initialState = {
    counter: 0
}

export const reducerCounterEx03 = (state = initialState, action: Action) => {
    switch (action.type) {
        case "UP":

            return {...state, counter:state.counter+1};

        case "DOWN":

            return {...state, counter:state.counter-1};
        default:
            return state
    }
}