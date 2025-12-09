import React from 'react'
import { useState } from "react";
import styles from "../components/Counter.module.css"

const Counter = () => {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>React Counter App</h1>

            <h2 className={styles.counter}>{count}</h2>

            <div className={styles.buttonBox}>
                <button className={styles.btn} onClick={increment}>+</button>
                <button className={styles.btn} onClick={decrement}>-</button>
                <button className={styles.resetBtn} onClick={reset}>Reset</button>
            </div>
        </div>
    )
}

export default Counter
