import {useState,useEffect} from "react";

function App(){
console.log("App running");
  const[input,setInput]=useState("");
  const[list,setList]=useState(()=> {
    const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
  }
  );
  const[count,setCount]=useState(()=>{
    const savedCount=localStorage.getItem("counts");
    return savedCount ? savedCount:"0";
  });
  const[text,setText]=useState("");
  const[isEdit,setIsEdit]=useState(null);
  const [theme,setTheme]=useState(()=>{
  const savedTheme=localStorage.getItem("theme");
  return savedTheme? savedTheme:"light";
  });
   const completed=list.filter((item)=>item.completed).length;
   const pending=list.length- completed;
  useEffect(() => {
   
    localStorage.setItem("counts", count);
  }, [count]); 
  useEffect(() => {
   setCount(list.length);
  }, [list]); 
  useEffect(() => {
   
    localStorage.setItem("tasks", JSON.stringify(list));
  }, [list]);
  
  useEffect(()=>{
    localStorage.setItem("theme",theme);
  },[theme])
  const handleAdd=()=>{
    if (input.trim() === "") return;
   const newTodo={
  id:Date.now(),
  text:input,
  completed:false
   }
   setList([...list,newTodo]);
   setInput("")
  };

   const handleDelete=(id)=>{
    const updatedList = list.filter((item) => item.id !== id);
    setList(updatedList);
   };

   const handleSave=(id)=>{
    const updatedList=list.map((item)=>
    item.id === id?
    {...item,text: text}:
    item
    );
    setList(updatedList);
   setIsEdit(null);
   };

  const handleToggle=(id)=>{
  const updatedList=list.map((item)=>
  item.id === id
  ? {...item, completed: !item.completed}
  : item
  );
  setList(updatedList);
  };
  
  return(
    <div
    style={{
    backgroundColor: theme === "dark" ? "#121212" : "#ffffff",
    color: theme === "dark" ? "#ffffff" : "#000000",
    minHeight: "100vh",
    width:"100vw",
    padding: "20px"
  }}
    >
  <h1>To-Do List</h1>
  <button 
  style={{backgroundColor:"#593F62",color:"white"}}
  onClick={()=>setList([])}>
  Clear All</button>
  <button 
  style={{backgroundColor:theme === "dark"? "white":"black",color:theme==="dark"? "black":"white"}}
  onClick={()=>setTheme(theme ==="light"? "dark":"light")}>
    {theme === "light"? "Switch to dark mode🌙":"Switch to light mode☀️"}
  </button>
  <div
  style={{display:"flex",gap:"40px"}}>
    <h4>Total tasks:{count}</h4>
    <h4 style={{color:"green"}}>Completed:{completed}</h4>
    <h4 style={{ color:"red"}}>Pending:{pending}</h4>
  </div>
  <br/>
  <br/>
  <input type="text" value={input} onChange={(event)=>setInput(event.target.value)} placeholder="Add to List"/>
  <button style={{ backgroundColor: "blue", color: "white" }} 
  onClick={handleAdd}>Add task</button>

  {
  list.map((item) => (
    <div key={item.id}
     style={{ 
    display: "flex", 
    
    alignItems: "center",
  
    marginBottom: "10px"
  }}
    >
   
     <div style={{flex:1}}><h3>{item.text}</h3> </div>

    <div 
    style={{display:"flex",gap:"5px"}}>
    <button style={{backgroundColor:"#BEB7A4",color:"white"}} 
    onClick={()=>handleDelete(item.id)}> Delete </button>
    <button style={{ backgroundColor: item.completed? "green":"red", color:"white"}}
    onClick={()=>handleToggle(item.id)}>{item.completed? "completed":"complete"}</button>
    {
  isEdit === item.id?
  ( <>
    <input 
  type="text"
  value={text} 
  onChange={(event)=>setText(event.target.value)}/>
  <button style={{backgroundColor:"#EF8354",color:"white"}}
  onClick={()=>
    handleSave(item.id) }>Save</button>
  </>
  )
  : (
    <>
    
    <button style={{backgroundColor:"#CACFD6",color:"white"}}
    onClick={()=>{
    setIsEdit(item.id);
    setText(item.text);
    }
    }>Edit</button>
    </>
  )
  }
  </div>
   </div>
  ))}
  
  
    </div>
  )
  
  
}
export default App;