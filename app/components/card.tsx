"use client";
import { decrement, increment } from "@/lib/features/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

export default function Card() {
    // UI received data from global state 
    const count = useAppSelector((state) => state.counter.value)

    // dispatch action
    const dispatch = useAppDispatch()

    return (
        <section>
            <h2>{count}</h2>
            <button onClick={() => dispatch(increment())}>Increases +</button>
            <button onClick={() => dispatch(decrement())}>Decrement -</button>
        </section>
    )
}