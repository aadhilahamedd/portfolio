import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addStudentAPI } from '../services/allAPI';



function Add() {
    const [student , setStudent]=useState({name:"",email:"",course:"",batch:"",grade:""}) 
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const handleUpload = async () => {
    const addStudent = await addStudentAPI(student)
    console.log(addStudent);
    
  }
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Add Student
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>New Register</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input onChange={(e)=>setStudent({...student,name:e.target.value})} className='form-control mt-1' type="text" placeholder='Enter Your Name' />
          <input onChange={(e)=>setStudent({...student,email:e.target.value})} className='form-control mt-2' type="text" placeholder='Enter Your Email' />
          <input onChange={(e)=>setStudent({...student,course:e.target.value})} className='form-control mt-2' type="text" placeholder='Course' />
          <input onChange={(e)=>setStudent({...student,batch:e.target.value})} className='form-control mt-2' type="text" placeholder='Batch' />
          <input onChange={(e)=>setStudent({...student,grade:e.target.value})} className='form-control mt-2' type="text" placeholder='Grade' />
          {/* <input onChange={(e)=>setStudent({...student,dateOfAdmission:e.target.value})} className='form-control mt-2' type="text" placeholder='date' /> */}

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button onClick={handleUpload} variant="primary">Add</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Add
