import { useState } from "react";

function App() {

  const [name, setName] = useState("");

  return (
    <>
      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <h4>{name}</h4>
    </>
  );
}

export default App;