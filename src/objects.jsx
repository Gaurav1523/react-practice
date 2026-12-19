function App()
{
  let Student = {
    name:"gaurav",
    age:23,
    course:"mca",
    city:"nanded"
  };
  return(
    <div>
      <h1>{Student.name}</h1>
      <h1>{Student.age}</h1>
      <h1>{Student.course}</h1>
      <h1>{Student.city}</h1>
    </div>
  );
}