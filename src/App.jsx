import Child from "./components/Child";

function App() {
  const name = "Arnav";
  const age = 19;
  const hobby = ["Coding", "Music"];

  return (
    <div>
      <h1>Parent Component</h1>

      <Child name={name} age={age} hobby={hobby} />
    </div>
  );
}

export default App;