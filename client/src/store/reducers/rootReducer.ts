import { combineReducers } from "redux";
import { reducerCouter } from "./reducerCouter";
import { reducerUser } from "./reducerUser";
import { reducerProfile } from "./reducerProfile";
import { reducerUserEx02 } from "./reducerUserEx02";
import { reducerCounterEx03 } from "./reducerCouterEx03";
import { reducerRandomNumber } from "./reducerRandomNumber";
import { reducerChangeState } from "./reducerChangeState";
import { reducerThemeLightDark } from "./reducerThemeLightDark";
import { reducerEx07 } from "./reducerEx07";

export const rootReducer = combineReducers({
    counter: reducerCouter,
    users: reducerUser,
    profile: reducerProfile,
    usersEx02: reducerUserEx02,
    counterEx03: reducerCounterEx03,
    randomNumber: reducerRandomNumber,
    changeState: reducerChangeState,
    changeThemeColor: reducerThemeLightDark,
    userEx07: reducerEx07,
})
