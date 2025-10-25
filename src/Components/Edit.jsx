import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { editStudentAPI } from '../services/allAPI';



function Edit({ data }) {
    const [show, setShow] = useState(false);

    const [editStudent, setEditStudent] = useState({ name: data.name, email: data.email, course: data.course, batch: data.batch, grade: data.grade })

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const handleUpdate = async () => {
        try {
            const updateStudent = await editStudentAPI(editStudent.email,editStudent)
            console.log(updateStudent)
        }
        catch(err){
            console.log(err);
            
        }
        
    }

    return (
        <>
            <Button className='btn btn-link' variant="primary" onClick={handleShow}>
                <i className="fa-solid fa-pen-to-square"></i>
            </Button>
            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Edit Form</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <input value={editStudent.name} onChange={(e) => setEditStudent({ ...editStudent, name: e.target.value })} className='form-control mt-1' type="text" placeholder='Enter Your Name' />
                    <input value={editStudent.email} onChange={(e) => setEditStudent({ ...editStudent, email: e.target.value })} className='form-control mt-2' type="text" placeholder='Enter Your Email' />
                    <input value={editStudent.course} onChange={(e) => setEditStudent({ ...editStudent, course: e.target.value })} className='form-control mt-2' type="text" placeholder='Course' />
                    <input value={editStudent.Batch} onChange={(e) => setEditStudent({ ...editStudent, batch: e.target.value })} className='form-control mt-2' type="text" placeholder='Batch' />
                    <input value={editStudent.grade} onChange={(e) => setEditStudent({ ...editStudent, grade: e.target.value })} className='form-control mt-2' type="text" placeholder='Grade' />
                    {/* <input value={editStudent.dateOfAdmission} onChange={(e) => setEditStudent({ ...editStudent, dateOfAdmission: e.target.value })} className='form-control mt-2' type="text" placeholder='Date' /> */}

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={handleUpdate} variant="primary">Update</Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Edit
