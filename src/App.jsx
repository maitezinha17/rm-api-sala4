import s from "./App.module.css"
import { api } from "./constants/api";
import { useState, useEffects } from "react";



function App() {
  const[data, setData] = useState ([]) 

  useEffect(() => {
    api.get(`/character`).then((response) => {
      setData(response.data.results)
    }).catch((error) =>{
      consele.error("Deu ruim!!!", error)
    })
  
    return () => {
      
    }
  }, [])
  

 
  return (

    <>
    <img src="" alt="" />
   <div>
    <h1>inputs vao aq</h1>
   </div>
  <main>


  </main>
    </>

  )
}

export default App
