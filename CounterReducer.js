import { Decrement, Increment, Reset } from "./CounterACtions";
const initial = {count:0}
export default function countReducer(state = initial,action){
    switch(action.type){
        case Increment:
        return {...state,count:state.count +1}
        case Decrement:
        return {...state,count:state.count -1}
        case Reset:
        return {...state,count:0}
        default:
            return state;
    }
}