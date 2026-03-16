"use client";
import { useAppSelector } from "@/lib/hooks"

export default function TextCard() {
    // UI received data from global state
    const count = useAppSelector((state) => state.counter.value)

    return (
        <section>
            <h2>{count}</h2>
        </section>
    )   
}