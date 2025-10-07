import "./App.css";

function Header({name, year}){
  return (<header>
    <h1>Welcome to my App</h1>
    <p>Created by {name} in {year}</p>
  </header>);
}

function App() {
  const language = "React";
  const framework = "Vite";
  return (
    <div>
      <Header name="Ahmed" year={new Date().getFullYear()} />
      <h1>Hello {language} with {framework} !!</h1>
    </div>
  );
}

export default App;
