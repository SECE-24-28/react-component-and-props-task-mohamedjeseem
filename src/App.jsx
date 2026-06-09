import Student from "./assets/component/stduent";
import Counter from "./assets/component/counter";
import Form from "./assets/component/form";
function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>React Mini Project</h1>

      <Student name="Jeseem" />
      <Student name="Rahul" />
      <Student name="Sara" />

      <div>
        <Counter />
      </div>

      <Form />
    </div>
  );
}

export default App;