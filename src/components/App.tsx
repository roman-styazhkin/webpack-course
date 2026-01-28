import { Outlet } from "react-router-dom";
import { useState } from "react";
import cls from './App.module.scss';

const foo = (bar: number) => {
    console.log(bar);
}
const App = () => {
    const [count, setCount] = useState(0);
    foo(5);

    return (
        <div data-testid={'App.DataTestId'}>
            <button onClick={() => setCount((prev) => prev + 1)}>Incrm</button>
            <div>{count}</div>
            <h1>Platform - {__PLATFORM__}</h1>
            <Outlet />
        </div>
    );
};

export default App;