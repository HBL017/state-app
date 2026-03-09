import { createSlice } from "@reduxjs/toolkit"

// Define type of initialState
interface CounterState{
    value: number
}

// 1. Initializen State
const initialState: CounterState = {
    value: 0
}

// Create Reducer (slice)
export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1
        }
    }
})

// 3. export action
export const {increment, decrement} = counterSlice.actions

// 4. export reducer
export default counterSlice.reducer