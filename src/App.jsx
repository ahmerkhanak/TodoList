// import MovieCard from "./components/MovieCard";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import NavBar from "./components/NavBar";
import {Routes, Route} from 'react-router-dom';
// import "./css/App.css";
import TodoList from "./TodoList";

// function App(){
//   return (
//     <div>
//       <NavBar />
//     <main className="main-content">
//       <Routes>
//         <Route path="/" element={<Home/>}/>
//         <Route path="/favorite" element={<Favorites/>}/>
//       </Routes>
//     </main>
//     </div>
//   );
// }


function App(){
  return <div>
    <TodoList/>
  </div>
}

export default App;


// import React, { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);
//   const [name, setName] = useState("");

//   // 1️⃣ Runs only once (when the component first loads)
//   useEffect(() => {
//     console.log("App mounted 🚀");
//     document.title = "React App Started";

//     // cleanup example (runs when component unmounts)
//     return () => {
//       console.log("App is unmounting ❌");
//     };
//   }, []); // empty array → run only once

//   // 2️⃣ Runs every time "count" changes
//   useEffect(() => {
//     console.log("Count changed 👉", count);
//     document.title = `Count is ${count}`;
//   }, [count]); // runs whenever count changes

//   // 3️⃣ Runs every time "name" changes
//   useEffect(() => {
//     if (name) {
//       console.log("Name updated 👉", name);
//     }
//   }, [name]); // runs whenever name changes

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>React useEffect Example</h1>
//       <h2>Count: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increase Count</button>

//       <div style={{ marginTop: "20px" }}>
//         <input
//           type="text"
//           placeholder="Type your name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <p>Hello, {name || "Stranger"}!</p>
//       </div>
//     </div>
//   );
// }






// export default App;
