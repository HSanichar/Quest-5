import React from "react";
import CoreConcepts from "./CoreConcepts";
import Examples from "./Examples";

function App() {
  return (
    <>
      <header>
        <h1>React Deep Dive</h1>
      </header>

      <main>
        <CoreConcepts />
        <Examples />
      </main>
    </>
  );
}

export default App;