import React from "react";
import useUserFetch from "./hook/useUserFetch";
import BaseUrl from "./api/BaseUrl";
import { TodoHook } from "./hook/TodoHook";
import AddUser from "./components/AddUser";
import ToDo from "./components/ToDo";

function App() {
  const { task, handleChange, onSendTask, data, loading, error, onDelete } = useUserFetch(BaseUrl);
  const { task: tasks, onSendTask: onSend, handleChange: handle, data: datas, onDelete: oDelete } = TodoHook(BaseUrl);


  return (
    <div style={{ padding: "1rem", fontFamily: "Arial" }}>

    <AddUser task={task} handleChange={handleChange} onSendTask={onSendTask} data={data} loading={loading} error={error} onDelete={onDelete}/>
    <ToDo tasks={tasks} onSend={onSend} handle={handle} datas={datas} oDelete={oDelete}/>

    
    </div>
  );
}

export default App;
