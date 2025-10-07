import "./App.css";

function Header(){
  return (<header>
    <h1>Welcome to my App</h1>
  </header>);
}

function App() {
  const language = "React";
  const framework = "Vite";
  return (
    <div>
      <Header />
      <h1>Hello {language} with {framework} !!</h1>
    </div>
  );
}

export default App;
