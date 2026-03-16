"use client";
import { decrement, increment } from "@/lib/features/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { Button } from "./ui/button";


export default function Card() {
    // UI received data from global state 
    const count = useAppSelector((state) => state.counter.value)

    // dispatch action
    const dispatch = useAppDispatch()

    return (
        <section>
            <h2>{count}</h2>
            <Button onClick={() => dispatch(increment())}>Increases +</Button>
            <Button onClick={() => dispatch(decrement())}>Decrement -</Button>
        </section>
    )
}