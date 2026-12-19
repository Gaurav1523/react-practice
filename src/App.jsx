// functons
function greet()
{
  return "welcome to react"
}
function students()
{
  return "my name is gaurav"
}

 function App()
{
  // variables
  let a = 50;
  let b = 20;

  // object
  let student = {
    name:"gaurav",
    age:24,
    city:"nanded"
  }

  // array
  let fruits = ["apple","manago","banana"];
  
  return(
    <div>
      <h1>{fruits[0]}</h1>
      <h1>{fruits[1]}</h1>
      <h1>{fruits[2]}</h1>
      <h1>{student.name}</h1>
      <h1>{student.age}</h1>
      <h1>{student.city}</h1>
      <h1>addition:{a+b}</h1>
      <h1>substraction:{a-b}</h1>
      <h1>multiplication:{a*b}</h1>
      <h1>division:{a/b}</h1>
     <h1>{greet()}</h1>
     <h1>{students()}</h1>
    </div>
  );
}
export default App;

