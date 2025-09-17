import  {useState} from "react";
function TodoList() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

   function addTask () {
        if (task.trim() == '') { 
            return 
        }  

        setList ([...list , task])
        setTask('')
    };
    function removeTask (indx) { 
        setList(list.filter ( (value , i ) => i!=indx   ))
    }
 

  return (
    <div> 

    <input
        value={task} onChange={(e) => setTask(e.target.value)} placeholder="Nhập task"
      />
      <button onClick={addTask}>Thêm</button>
    <ul> 
        { 
            list.map
            ((value , index) => ( <li key = {index}>{value} <button onClick={() => removeTask(index)} >Xóa</button> </li> ))
        }
    </ul>

    </div> 
  )
}

export default TodoList;
