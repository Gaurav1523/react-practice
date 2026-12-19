function App()
{
  return (
  <div>
    <button onClick={()=>alert("button clicked")}>
          click me
    </button>
  </div>
  );
}
export default App;

// Call Function on Click Event
function App()
{
  function showMessage()
  {
    alert("welcome to react");
  }
  return(
    <div>
      <button onClick={showMessage}>click me</button>
    </div>
  );
}

// Call Arrow Function
function App(){
  const greet = () =>{
  alert("hello");
};
return(
  <div>
    <button onClick={greet}>submit</button>
  </div>
);
}



// Concept	Syntax
// Normal JS call	greet()
// React component call	<Welcome />
// Button click	onClick={greet}
// Arrow function	=>const greet = () => {}
// Direct arrow call	onClick={() => greet()}
// Parameter pass	"onClick={() => greet(""Gaurav"")}"
// Multiple parameters	"onClick={() => greet(""Gaurav"", 23)}"