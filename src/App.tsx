
import "./App.css"
import Movies from "./Movies/Movies"
import MovieCreation from "./Movies/MovieCreation"
import type { JSX } from "react"

function App():JSX.Element {
 
  return (
   < div>
<MovieCreation />
<Movies />
   </div>
   
  )
}
export default App
