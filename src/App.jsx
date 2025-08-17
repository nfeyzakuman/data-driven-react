import { useState } from "react";
import Header from "./components/Header.jsx";
import Entry from "./components/Entry.jsx";
import data from "./data.js";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // const componentData  = data.map( entry => { 
  //   return <Entry 
  //       key={entry.id}
  //       mainImage={entry.img}
  //       country= {entry.country}
  //       mapsHref= {entry.googleMapsLink}
  //       entryTitle={entry.title}
  //       tripDates={entry.dates}
  //       entryText={entry.text}
  //       /> 
  
  // })

    const componentData  = data.map( entry => {     
    return <Entry 
        key={entry.id}
        entry={entry}
        /> 
  })

// const componentData  = data.map( entry => {     
//     return <Entry 
//         key={entry.id}
//         {...entry} //with this one we dont need props.entry.title etc
//         /> 
//   })

 


  return (
    <>
      <Header />
      <main className="container">
        {componentData}
      </main>
    </>
  );
}

export default App;
