import React, { useState } from "react";
import Section from "./Section";

export default function Examples() {
  const [activeTab, setActiveTab] = useState(null);

  function handleClick(tab) {
    setActiveTab(tab);
  }

  return (
    <Section id="examples" title="Examples">
      <menu>
        <button onClick={() => handleClick("components")}>
          Components
        </button>
        <button onClick={() => handleClick("jsx")}>
          JSX
        </button>
        <button onClick={() => handleClick("props")}>
          Props
        </button>
        <button onClick={() => handleClick("state")}>
          State
        </button>
      </menu>

      {!activeTab && <p>Please select a topic.</p>}
      {activeTab && <p>You selected: {activeTab}</p>}
    </Section>
  );
}