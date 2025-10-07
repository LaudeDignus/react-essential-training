import "./App.css";

function Header({name, year}){
  return (<header>
    <h1>Welcome to my App</h1>
    <p>Created by {name} in {year}</p>
  </header>);
}

const itemLanguages = ["JavaScript", "Python", "Go"];

const itemLanguagesObject = itemLanguages.map((item,i)=>{ return {id:i,name:item}})

console.log(itemLanguagesObject);

function ListItem({items}){
  return (
    <>
      <h2>Programming Languages</h2>
      <ul>
        {items.map((item)=> <li key={item.id} style={{listStyleType:"none"}}>{item.name}</li>)}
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
      <ListItem items={itemLanguagesObject} />
    </div>
  );
}

export default App;
