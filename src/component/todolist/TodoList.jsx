import { Brush, BrushCleaning, Plus, Trash2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

const TodoList = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(()=>{
 const saveTodos = localStorage.getItem("todos");
 if(saveTodos){
  setTodos(JSON.parse(saveTodos));
 }
   console.log(saveTodos);
  },[])
  
  
  useEffect(()=>{
 localStorage.setItem("todos",JSON.stringify(todos));
  },[todos]);
  const handelAdd = () => {

    if (task.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please write Something befor adding!",
      });
    }

    else {
      setTodos([...todos, task]);
      Swal.fire({
        position: "bottom-end",
        icon: "success",
        title: "Your task has been added",
        showConfirmButton: false,
        timer: 1500
      });
      setTask("");

    }

  }
  const handelDelete = (item) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        const newTodo = todos.filter((todo, index) => index !== item);
        setTodos(newTodo);
        localStorage.setItem("todos",JSON.stringify(newTodo))
        Swal.fire({
          title: "Deleted!",
          text: "Your Task has been deleted.",
          icon: "success"
        });
      }
    });
  }

  return (
    <div>
      <h1 className='text-3xl font-bold text-center mt-3'>Add Your Task Now</h1>
      <div className='flex justify-center
           items-center gap-3 my-4'>
        <input onChange={(e) => setTask(e.target.value)} value={task} type="text" placeholder="Type here" className="input" />
        <button onClick={handelAdd} className="btn btn-active btn-primary"><Plus /> Add</button>
      </div>

      <div>


        <div className="overflow-x-auto w-[800px] mx-auto ">
          {
            todos.length?
              <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th className='text-center'>SL</th>
                <th className='text-center'>Tasks</th>
                <th className='text-center'>Action</th>

              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {
                todos.map((todo, index) => (
                  <tr>
                    <th className='text-center'>{index + 1}</th>
                    <td className='text-center'>{todo}</td>
                    <td className='text-center'><button className="btn btn-active btn-error " onClick={() => handelDelete(index)}> <Trash2 className='text-white'/> </button></td>
                  </tr>
                ))
              }

            </tbody>
          </table>:<div className='flex justify-center items-center mt-20 py-10 border'>
          <BrushCleaning className='h-[200px] w-[200px] opacity-10 text'/>
          </div>
          }
        
        </div>

      </div>
    </div>
  );
};

export default TodoList;