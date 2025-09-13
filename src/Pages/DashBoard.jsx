import React, { useEffect, useState } from 'react'
import JobCard from '../Components/JobCard'
import MangerJob from '../Components/MangerJob'
import { getallJobDataAPI } from '../Service/allApi'

function DashBoard() {

  const [jobData, setJobdata] = useState([])
  const [isJobAdded, setIsJobAdded] = useState()
  const [isJobUpdated, setIsJobUpdated] = useState()


  // get job data

  const getallJobs = async () => {
    try {
      const result = await getallJobDataAPI()
      console.log(result);
      setJobdata(result.data)
     
    } catch (error) {
      console.log(error);

    }
  }

  console.log(jobData);

  useEffect(() => {
    getallJobs()
  }, [isJobAdded,isJobUpdated])

  return (

    <>
      <div className="container mt-5">

        <div className='d-flex justify-content-between'>
          <h1>Dashboard</h1>
          <MangerJob  setIsJobAdded ={setIsJobAdded} />
        </div>


        <div className="row mt-5">
          {jobData?.length > 0 ? (
            jobData?.map((job) => (
              <div className="col-md-4">
                <JobCard setIsJobAdded={setIsJobAdded}  setIsJobUpdated = {setIsJobUpdated} job={job}/>
              </div>
            ))) :
            <h4 className='text-center text-danger'> No Jobs Added</h4>

          
          }
        </div>
      </div>

    </>
  )
}

export default DashBoard