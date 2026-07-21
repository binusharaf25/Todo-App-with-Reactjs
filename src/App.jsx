import Todo from "./Todo";

const App=()=>{
  return(
    <div style={{width:"480px"}}>
      <h1 style={{fontWeight:"bold",fontFamily:"-apple-system",backgroundColor:"#8B639B", textAlign:"center", padding:"5px 20px"}}>Cool Todo App!</h1>
      <Todo />
    </div>
  )
}
export default App;