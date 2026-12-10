import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import React, { useEffect, useState } from 'react';
import axios from 'axios';
const TodoApi = () => {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState("");
    const [editing, setEditing] = useState(false);

    const API=`https://full-stack-aot0.onrender.com/todo/`;

    useEffect(()=>{
        fetchApi();
    },[])
    const fetchApi=async()=>{
        const res=await axios.get(API,{
            withCredentials:true
        });
        setTodos(res.data);
    }
    const handleChange = (e) => {
        setTask(e.target.value);
    }
    const handleEdit = (todo) => {
        setTask(todo.task);
        setEditing(todo._id);
    }
    const handleDelete = async(id) => {
        await axios.delete(`${API}${id}`,{
            withCredentials:true
        });
        fetchApi();
    }
    const handleAddorEdit = async(e) => {
        e.preventDefault();

        if (editing) {
            await axios.put(`${API}${editing}`,{task},{
                withCredentials:true
            });
            
        }
        else {
            await axios.post(`${API}`,{task},{
                withCredentials:true
            });
        }
        fetchApi();
        setEditing(false);
        setTask("");
    }
    const handleCompleted=async(todo)=>{
        await axios.put(`${API}${todo._id}`,{completed:! todo.completed},{
            withCredentials:true
        });
        fetchApi();
    }
    return (
        <div>
            <form>
                <Label>Task:</Label>
                <Input type="text"
                    placeholder="Enter the task"
                    name="task"
                    value={task}
                    onChange={(e) => handleChange(e)}
                />
                <Button variant='destructive' onClick={(e) => handleAddorEdit(e)}>{editing ? "Update" : "Add"}</Button>
            </form>
            {todos.map((todo) => (
                <Card key={todo._id}>
                    <CardHeader>
                        <CardTitle>
                            <span>{todo.task}</span>
                            </CardTitle>
                            <CardAction>
                                <Button onClick={()=>handleCompleted(todo)}>{todo.completed?"Completed":"In-Progress"}</Button>
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <Button variant='outline' onClick={() => handleEdit(todo)}>✏️</Button>
                            <Button variant='destructive' onClick={() => handleDelete(todo._id)}>🗑️</Button>
                        </CardContent>
                        {/* <CardTitle>{todo.task}</CardTitle> */}
                    
                </Card>
            ))}
        </div>
    )
}

export default TodoApi