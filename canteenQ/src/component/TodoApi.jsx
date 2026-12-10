
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle
} from '../components/ui/card';

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TodoApi = () => {

    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState("");
    const [editing, setEditing] = useState(null);

    const API = "https://full-stack-aot0.onrender.com/todo/";

    useEffect(() => {
        fetchApi();
    }, []);

    // Fetch Todos
    const fetchApi = async () => {
        try {
            const res = await axios.get(API, {
                withCredentials: true
            });

            setTodos(res.data);

        } catch (error) {
            console.log("Fetch Error:", error.response?.data || error.message);
        }
    };

    // Handle Input
    const handleChange = (e) => {
        setTask(e.target.value);
    };

    // Edit Todo
    const handleEdit = (todo) => {
        setTask(todo.task);
        setEditing(todo._id);
    };

    // Delete Todo
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`, {
                withCredentials: true
            });

            fetchApi();

        } catch (error) {
            console.log("Delete Error:", error.response?.data || error.message);
        }
    };

    // Add or Update Todo
    const handleAddorEdit = async (e) => {
        e.preventDefault();

        if (!task.trim()) {
            alert("Please enter a task");
            return;
        }

        try {
            if (editing) {

                await axios.put(
                    `${API}${editing}`,
                    { task },
                    { withCredentials: true }
                );

            } else {

                await axios.post(
                    API,
                    { task },
                    { withCredentials: true }
                );

            }

            setTask("");
            setEditing(null);

            fetchApi();

        } catch (error) {
            console.log("Add/Update Error:", error.response?.data || error.message);
        }
    };

    // Mark Todo Completed
    const handleCompleted = async (todo) => {
        try {
            await axios.put(
                `${API}${todo._id}`,
                { completed: !todo.completed },
                { withCredentials: true }
            );

            fetchApi();

        } catch (error) {
            console.log("Update Error:", error.response?.data || error.message);
        }
    };

    return (
        <div>

            <form onSubmit={handleAddorEdit}>

                <Label>Task:</Label>

                <Input
                    type="text"
                    placeholder="Enter the task"
                    name="task"
                    value={task}
                    onChange={handleChange}
                />

                <Button type="submit">
                    {editing ? "Update" : "Add"}
                </Button>

                {editing && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                            setEditing(null);
                            setTask("");
                        }}
                    >
                        Cancel
                    </Button>
                )}

            </form>

            {todos.map((todo) => (

                <Card key={todo._id}>

                    <CardHeader>

                        <CardTitle>
                            <span>{todo.task}</span>
                        </CardTitle>

                        <CardAction>
                            <Button
                                type="button"
                                onClick={() => handleCompleted(todo)}
                            >
                                {todo.completed ? "Completed" : "In-Progress"}
                            </Button>
                        </CardAction>

                    </CardHeader>

                    <CardContent>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleEdit(todo)}
                        >
                            ✏️
                        </Button>

                        <Button
                            type="button"
                            variant="destructive"
                            onClick={() => handleDelete(todo._id)}
                        >
                            🗑️
                        </Button>

                    </CardContent>

                </Card>

            ))}

        </div>
    );
};

export default TodoApi;
