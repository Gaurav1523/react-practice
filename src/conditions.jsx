// ternary operator
// condition ? trueExpression : falseExpression => syntax
function App()
{
  const age=20;
  
  return(
    <div>
    {age >= 18 ? <h1>eligible</h1>:<h1>not eligible</h1>}
    </div>
  );
}
export default App;

// logical and
// condition && <HTML /> => syntax
function App()
{
  const islogin = true;
  return(
  <div>
  {islogin && <h1>welcome user</h1>}
  </div>
  );
}

// ifelse inside function
function App()
{
  let marks = 75;
  let result;

  if (marks >= 40)
  {
    result="pass";
  }
  else
  {
   result = "fail";  
  }
  return(
    <div>
      <h1>{result}</h1>
    </div>
  );
}
// export default App;
