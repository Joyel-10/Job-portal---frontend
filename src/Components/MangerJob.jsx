import React from 'react'
import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { addJobDataAPI, getEditJobDataAPI, updateEditJobDataAPI } from '../Service/allApi';


function MangerJob({ isEDit, setIsJobAdded, jobId, setIsJobUpdated }) {
  console.log(jobId);


  const [show, setShow] = useState(false);

  const [jobData, setJobdata] = useState({
    jobTitle: "",
    company: "",
    location: "",
    salary: "",
    description: ""
  })
  console.log(jobData);



  const handleAddJob = async () => {
    const { jobTitle, company, location, salary, description } = jobData
    console.log(jobTitle, company, location, salary, description);

    if (!jobTitle || !company || !location || !salary || !description) {
      alert('Fill the form Complelely')
    } else {
      try {

        const result = await addJobDataAPI(jobData)
        console.log(result);
        setIsJobAdded(result)

        handleClose()
      } catch (error) {
        console.log(error);

      }
    }
  }
  const getEditJobData = async () => {
    try {
      const result = await getEditJobDataAPI(jobId)
      console.log(result);
      setJobdata(result.data)

    } catch (error) {
      console.log(error);

    }
  }

  const handUpdateJob = async () => {

    const { jobTitle, company, location, salary, description } = jobData
    console.log(jobTitle, company, location, salary, description);

    if (!jobTitle || !company || !location || !salary || !description) {
      alert('Fill the form Complelely')
    } else {
      try {

        const result = await updateEditJobDataAPI(jobId, jobData)
        console.log(result);
        setIsJobUpdated(result)
        handleClose()

      } catch (error) {
        console.log(error);

      }
    }
  }


  const handleClose = () => setShow(false);
  const handleShow = () => {
    getEditJobData()
    setShow(true)
  };


  return (
    <>
      {isEDit ?
        <Button variant="primary" onClick={handleShow}>
          Edit Job
        </Button>
        :
        <Button variant="primary" onClick={handleShow}>
          Add Job
        </Button>}
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          {isEDit ?
            <Modal.Title>Edit Job</Modal.Title> :
            <Modal.Title>Add Job</Modal.Title>}
        </Modal.Header>
        <Modal.Body>
          <div>
            <label htmlFor="">Job Title</label>
            <input type='text' onChange={(e) => setJobdata({ ...jobData, jobTitle: e.target.value })} value={jobData?.jobTitle} placeholder='Enter Job Title'
              className='form-control mt-2' />
          </div>
          <div>
            <label htmlFor="">Company</label>
            <input type='text' onChange={(e) => setJobdata({ ...jobData, company: e.target.value })} value={jobData?.company} placeholder='Enter Company Name' className='form-control mt-2' />
          </div>
          <div>
            <label htmlFor="">Location</label>
            <input type='text' onChange={(e) => setJobdata({ ...jobData, location: e.target.value })} value={jobData?.location} placeholder='Enter Company Location' className='form-control mt-2' />
          </div>
          <div>
            <label htmlFor="">Salary</label>
            <input type='text' onChange={(e) => setJobdata({ ...jobData, salary: e.target.value })} value={jobData?.salary} placeholder='Ex : 10,00,000/year' className='form-control mt-2' />
          </div>
          <div>
            <label htmlFor="">Description</label>
            <input type='text' onChange={(e) => setJobdata({ ...jobData, description: e.target.value })} value={jobData?.description} id='' placeholder='Enter Job Description' className='form-control mt-2' />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary">
            Clear
          </Button>
          {isEDit ? <Button onClick={handUpdateJob} variant="primary">Update Job</Button> :
            <Button onClick={handleAddJob} variant="primary">Add Job</Button>}
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default MangerJob