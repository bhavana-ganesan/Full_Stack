
import React, { useState } from 'react';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const API = 'https://full-stack-aot0.onrender.com';

    const userSchema = z.object({
        email: z.string().email("Invalid Email"),
        password: z.string().min(8, "Enter at least 8 characters")
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = userSchema.safeParse(user);

        if (!response.success) {
            alert(response.error.issues[0].message);
            return;
        }

        try {

            const userData = await axios.post(
                `${API}/user/login`,
                user,
                {
                    withCredentials: true
                }
            );

            console.log("Login Response:", userData.data);

            alert("Login Successfully");

            navigate('/dashboard');

        } catch (err) {

            console.log("Login Error:", err.response?.data || err.message);

            alert(
                err.response?.data?.message ||
                "Login Failed. Please try again."
            );

        }
    };

    return (
        <div>

            <form onSubmit={handleSubmit}>

                <label>Email:</label>

                <input
                    type="email"
                    placeholder="Enter the email"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                />

                <br />
                <br />

                <label>Password:</label>

                <input
                    type="password"
                    placeholder="Enter the password"
                    name="password"
                    value={user.password}
                    onChange={handleChange}
                />

                <br />
                <br />

                <button type="submit">
                    Submit
                </button>

            </form>

        </div>
    );
};

export default Login;
