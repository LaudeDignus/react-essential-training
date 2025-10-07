import "./App.css";
import svgIcon from "./assets/react.svg";

function Header({name, year}){
  return (<header>
    <h1>Welcome to my App</h1>
    <p>Created by {name} in {year}</p>
  </header>);
}

const itemLanguages = ["JavaScript", "Python", "Go"];

const itemLanguagesObject = itemLanguages.map((item,i)=>{ return {id:i,name:item}})

console.log(itemLanguagesObject);

function Main({items}){
  return (
    <main>
      <img src={svgIcon} alt="React Logo" height={90}/>
      <h2>Hello {language} with {framework} !!</h2>
      <h2>Programming Languages</h2>
      <ul>
        {items.map((item)=> <li key={item.id} style={{listStyleType:"none"}}>{item.name}</li>)}
      </ul>
    </main>
    )
}

function App() {
  const language = "React";
  const framework = "Vite";
  return (
    <>
      <Header name="Ahmed" year={new Date().getFullYear()} />
      <Main items={itemLanguagesObject} />
    </>
  );
}

export default App;
