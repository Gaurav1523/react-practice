// Array with map() Method

// array.map((item) => (
//     <h1>{item}</h1>
// ))



function App()
{
  const fruits = ["apple","mango","banana"];
  return(
  <div>
    {
      fruits.map((item)=>(<h1 key={item}>{item}</h1>))
    }
  </div>
  );
}
export default App;

function App()
{
  const fruits = ["apple","mango","banana"];
  return(
  <div>
    {fruits.map((item,index)=>(
      <h1 key={index}>{index}-{item}</h1>
    ))}
  </div>
  );
}

// Array of Objects with JSX

function App()
{
  let students=[
    {id:1,name:"gaurav",course:"mca"},
    {id:2,name:"rahul",course:"bca"},
    {id:3,name:"amit",course:"bsc"}
  ];
  return(
    <div>
     {
      students.map((student)=>(
        <div key={student.id}>
          <h1>{student.name}</h1>
          <h1>{student.course}</h1>
        </div>
      ))
     }
    </div>
  );
}



// Nested Array in React
function App()
{
  const students = [
    {
        id: 1,
        name: "Rahul",
        subjects: ["Python", "Java", "React"]
    },
    {
        id: 2,
        name: "Amit",
        subjects: ["HTML", "CSS", "JavaScript"]
    }
  ];
  return (
    <div>
      {
        students.map((student)=>(
          <div key={student.id}>
            <h1>{student.name}</h1>

            {
              student.subjects.map((subject,index)=>{
                return <p key={index}>{subject}</p>;

            })
            }
          </div>

        ))
      }
    </div>
  )
 
}




// Method	Purpose
// map()=>	Array elements display karna
// filter()	=>Condition ke according elements select karna
// find()=>	Ek matching element find karna
// reduce()=>	Array se single value calculate karna
// includes()=>	Value exist karti hai ya nahi check karna
// some()=>	Kya koi ek element condition satisfy karta hai
// every()=>	Kya saare elements condition satisfy karte hain
// slice()=>	Array ka portion return karna
// sort()=>	Elements sort karna

