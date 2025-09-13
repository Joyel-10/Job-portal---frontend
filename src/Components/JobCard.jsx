import React from 'react'
import Card from 'react-bootstrap/Card';
import { Button } from 'react-bootstrap';
import MangerJob from '../Components/MangerJob'
import { deleteJobDataAPI } from '../Service/allApi';

function JobCard({job, setIsJobAdded, setIsJobUpdated}) {
  console.log(job);

  const handleDelete = async(id)=>{
    // console.log(id);
    
    try {
      const result = await deleteJobDataAPI(id)
      console.log(result);
      setIsJobAdded(result)
      
    } catch (error) {
      console.log(error);
      
    }

  }
  
  return (
    <>
    <div>
    <Card style={{ width: '100%' }} className='mb-3'>
      <Card.Body>
        <Card.Title>{job?.jobTitle}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{job?.company}</Card.Subtitle>
        <Card.Subtitle className="mb-2 text-muted">Location:{job?.location}</Card.Subtitle>
        <Card.Subtitle className="mb-2 text-muted">Salary: {job?.salary}</Card.Subtitle>
        <Card.Text>
          {
            job?.description
          }
        </Card.Text>
        <div className='d-flex justify-content-around'>
         < MangerJob isEDit={true}  jobId ={job?.id} setIsJobUpdated = {setIsJobUpdated}/>
          <Button onClick={()=>handleDelete (job?.id)} variant="danger">Delete</Button>
        </div>
      </Card.Body>
    </Card>
    </div>
    
    </>
  )
}

export default JobCard