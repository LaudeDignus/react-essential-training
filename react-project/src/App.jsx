import "./App.css";

function Header({name, year}){
  return (<header>
    <h1>Welcome to my App</h1>
    <p>Created by {name} in {year}</p>
  </header>);
}

const itemLanguages = ["JavaScript", "Python", "Go"];

function ListItem({items}){
  return (
    <>
      <h2>Programming Languages</h2>
      <ul>
        {items.map((item)=> <li style={{listStyleType:"none"}}>{item}</li>)}
      </ul>
    </>
    )
}

function App() {
  const language = "React";
  const framework = "Vite";
  return (
    <div>
      <Header name="Ahmed" year={new Date().getFullYear()} />
      <h1>Hello {language} with {framework} !!</h1>
      <ListItem items={itemLanguages} />
    </div>
  );
}

export default App;
