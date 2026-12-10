import { useParams } from "react-router-dom"

const CourseDetails=()=>{

    const {id}=useParams();
    
    const CourseDetail=[
        {
            CID : 1,
            CourseName:"JavaScript",
            description:"Pl"
        },
        {
            CID : 2,
            CourseName:"MERN",
            description:"Full Stack"
        },
        {
            CID : 3,
            CourseName:"Java",
            description:"Pl"
        }
    ]
    
    const course=CourseDetail.filter((course)=>Number(id)==course.CID)
    console.log(course)
    return(
        <div>
            {course.map((c)=>(
                <>
                  <h1>Course Detail of{id}</h1>
                  <p>Course Name : {c.CourseName}</p>
                  <p>Description : {c.description}</p>
                </> 
            ))}     

        </div>
    )
}
export default CourseDetails
