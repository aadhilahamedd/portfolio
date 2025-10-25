import React, { useEffect, useState } from 'react'
import Edit from '../Components/Edit'
import Add from '../Components/Add'
import { deleteStudentAPI, getAllStudentAPI } from '../services/allAPI'






function Landing() {

  const [studentDetails, setStudentDetails] = useState([])
  console.log(studentDetails);

  const [deleteResponse, setDeleteResponse] = useState({})

  useEffect(() => {
    getStudentDetails()

  }, [deleteResponse])

  const getStudentDetails = async () => {
    try {
      const Result = await getAllStudentAPI()
      console.log(Result);
      setStudentDetails(Result.data)
    }
    catch (err) {
      console.log(err);

    }

  }

  const handleDelete = async (id) => {
    try {
      const Result = await deleteStudentAPI(id)
      console.log(Result);
      if(Result.status==200){
        setDeleteResponse(Result)
      }
    }
    catch(err){
      console.log(err);
      
    }
    
  }


  return (
    <>

      <div className=''>
        <h1 className='text-center mt-4'>Student Managment Form</h1>
        <div className='text-center mt-5'>
          <Add />
        </div>

        <div className='p-5 ms-5 text-center d-flex align-item-center justify-content-center flex-column'>
          <table border='1' cellPadding={10}>

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Batch</th>
                <th>Grade</th>
                {/* <th>Date</th> */}
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {
                studentDetails.map(data => (
                  <tr>

                    <td>{data.name}</td>
                    <td>{data.email}</td>
                    <td>{data.course}</td>
                    <td>{data.batch}</td>
                    <td>{data.grade}</td>
                    {/* <td>{data.dateOfAdmission}</td> */}
                    <td><Edit data={data} /> </td>
                    <td>
                      <button onClick={() => handleDelete(data.email)} className='btn btn-link'><i className="fa-solid fa-trash"></i></button>
                    </td>

                  </tr>
                ))
              }
            </tbody>

          </table>
        </div>

      </div>

    </>
  )
}

export default Landing
