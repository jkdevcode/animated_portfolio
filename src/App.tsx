import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Avatar } from "@nextui-org/avatar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <div className="flex gap-4 items-center pt-4">
        <Avatar
          className="w-6 h-6 text-tiny"
          src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
        />
        <Avatar
          size="sm"
          src="https://i.pravatar.cc/150?u=a04258a2462d826712d"
        />
        <Avatar
          size="md"
          src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
        />
        <Avatar
          size="lg"
          src="https://i.pravatar.cc/150?u=a04258114e29026302d"
        />
        <Avatar
          className="w-20 h-20 text-large"
          src="https://i.pravatar.cc/150?u=a04258114e29026708c"
        />
      </div>
    </>
  );
}

export default App;
