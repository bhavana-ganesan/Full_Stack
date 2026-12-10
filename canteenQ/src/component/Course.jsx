import {Outlet,useNavigate} from 'react-router-dom'

const Course=()=>{
    const navigate=useNavigate();
    const CourseList=[
        {CID : 1,CourseName : "Java Script"},
        {CID : 2,CourseName : "MERN"},
        {CID : 3,CourseName : "java"},

    ]
    const handleClick=(id)=>{
        navigate(`course/${id}`);

    }


    return(
        <div>
            {CourseList.map((course)=>(
                <button
                key={course.CID}
                onClick={()=>handleClick(course.CID)}
                >{course.CourseName}</button>
            ))}
            <Outlet />

        </div>
    )
}
export default Course