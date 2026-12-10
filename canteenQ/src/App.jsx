import React from "react";
import Navbar from './component/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Contact from './pages/Contact';
import Parent from './component/Parent';
import Counter from './component/Counter';
import Login from './Auth/Login';
import Effect from './Hooks/Effect';
import FetchApi from "./Hooks/FetchApi";
import Reducer from './Hooks/Reducer';
import User from './pages/User';
import {Routes,Route} from "react-router-dom"
import Dashboard from "./component/Dashboard";
import Course from "./component/Course";
import CourseDetails from "./component/CourseDetails";
import NotFound from "./pages/NotFound";
import ErrorBoundray from "./component/ErrorBoundray";
import Todo from "./component/Todo"
import TodoApi from "./component/TodoApi";
import FileUpload from "./pages/FileUpload"
import AIChat from "./pages/AIChat";
import { Upload } from "lucide-react";
import SocketEg from "./pages/SocketEg";
const App=()=>{
  return(
      <>
     
     <Routes>
      <Route path='/dashboard' element={<Dashboard/>}>
       <Route path="home" element={<Home name="maha"/>}/>
       <Route path='about' element={<About/>}/>
       <Route path='contact' element={<Contact/>}/>
       <Route path='service' element={
        <ErrorBoundray>
          <Service/>
          </ErrorBoundray>
        }></Route>
       <Route path='state' element={<Counter/>}/>
       <Route path='effect' element={<Effect/>}/>
       <Route path='userData' element={<FetchApi/>}/>
       <Route path='props' element={<Parent/>}/>
       <Route path='reducer' element={<Reducer/>}/>
       <Route path='todo' element={<Todo/>}/>
       <Route path='todoapi' element={<TodoApi/>}/>
       <Route path='fileupload' element={<FileUpload/>}/>
       <Route path='user' element={<User/>}/>
       <Route path='socket' element={<SocketEg/>}/>
       <Route path='aichat' element={<AIChat/>}/>
       <Route path='course' element={<Course/>}>
        <Route path='course/:id' element={<CourseDetails/>}/>
       </Route>
      </Route>
      <Route path='/' element={<Login/>}/>
      <Route path="*" element={<NotFound/>}/>
     </Routes>
        
      </>
    
  )
}
export default App;