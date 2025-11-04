import  {useEffect,useState} from 'react';
  function Main (){
    const [todos,setTodos] = useState([]);
    const[task,setTask]=useState("");
    const handleSubmit=async()=>{
      setTodos([...todos,task]);
    }
    useEffect(() => {
      console.log("task is ",todos);
    },[todos]);
  
    return ( 
      <>
        <div className="App" style={{textAlign:"center",marginTop:"50px"}}>
      <h2>To Do List</h2>
      <input type='text'placeholder='Enter a task'
      value='task'
      onChange={(e)=>setTask(e.target.value)}
       style={{
        padding:"10px",
        width: "300px",
        borderRadius:"5px",
        border: "1px solid #ccc"
      }}
      />
    <button
    style={{
      padding:"10px 15px",
      borderRadius: "5px",
      border: "none",
      backgroundColor:"#28a745",
      color:"#fff",
      cursor:"pointer",
      marginLeft:"10px"
    }}
    >Add task</button>
    </div>
    </> );
  }
export default Main ;