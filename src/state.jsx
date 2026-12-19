import React,{useState} from "react";
function App()
{
  const[count,setCount]=useState(0);
  const[like,setLike]=useState(0);
  const[age,setage]=useState(0);

  function increase()
  {
    setCount(count+1)
  }

  function likeincrease()
  {
    setLike(like + 1)
  }
  function increaseage()
  {
    setage(age+1)
  }
  function decreaseage()
  {
    setage(age-1)
  }
  function reset()
  {
    setage(0);
  }

  return(
    <div>
      <h1>{count}</h1>
      <h1>likecount:{like}</h1>

      <button onClick={increase}>Increase</button>
      <button onClick={likeincrease}>like</button>
      <button onClick={increaseage}>Age Counter increase</button>
      <button onClick={decreaseage}>decrease age</button>
            <button onClick={reset}>decrease age</button>

    </div>
  )
}
export default App;



function counterOne()
{
  const[count,setcount]= useState(0);
  return(
   <div>
    <button onClick={()=>setcount(count + 1)}>increase one</button>
   </div>
  );
}

function App()
{
  const[name,setName] = useState("");
  const[email,setemail]=useState("");
  const[age,setage]=useState(0);
  const[city,setcity]=useState("");
  return(
     <div>
      <input type="text" placeholder="enter name" value="name" onChange={(e)=> setName(e.target.value)} /><br/><br/>

     </div>
  )
}