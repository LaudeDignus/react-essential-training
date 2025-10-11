import { useEffect, useReducer } from "react";
import "./App.css";
import svgIcon from "./assets/react.svg";

function Header({name, year, state}){
  return (<header>
    <h1>Welcome to my App {state ? "In Progress" : "Completed"}</h1>
    <p>Created by {name} in {year}</p>
  </header>);
}

const itemLanguages = ["JavaScript", "Python", "Go"];
const [language, framework] = ["JavaScript", "React"];

const itemLanguagesObject = itemLanguages.map((item,i)=>{ return {id:i,name:item}})

console.log(itemLanguagesObject);

function Main({items,state,toggle}){
  return (
    <main>
      <img src={svgIcon} alt="React Logo" height={90}/>
      <h2>Hello {language} with {framework} !!</h2>
      <h2>Programming Languages {state ? "In Progress" : "Completed"}</h2>
      <button onClick={toggle}>{state ? "Complete" : "Undo"}</button>
      <ul>
        {items.map((item)=> { return <li key={item.id} style={{listStyleType:"none"}}> {item.name}</li>})}
      </ul>
    </main>
    );
}

function App() {
  // const [state,setState] = useState(true);
  const [state,toggle]= useReducer((state)=>!state,true);
  useEffect(()=>{
    console.log(`State Changed: ${(state? "In Progress" : "Completed")}`);
  },[state])
  return (
    <>
      <Header name="Ahmed" year={new Date().getFullYear()} state={state} />
      <Main items={itemLanguagesObject} state={state} toggle={toggle} />
    </>
  );
}

export default App;
