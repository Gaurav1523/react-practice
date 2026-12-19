// Function with Parameters
function App()
{
 function Student(name)
 {
   return <h2>student Name:{name}</h2>
 }
 return(
  <div>
    {Student("gaurav")}
  </div>
 );
}
export default App;


// Function returning JSX
function App()
{
  function Welcome()
  {
    return <h1>Welcome to React</h1>
  }
  return (
    <div>
      <Welcome/>
    </div>
  )
}
