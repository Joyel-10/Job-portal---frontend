import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

function Home() {

  const navigate = useNavigate()
  return (
    <>
      <div>
        <div className="row">
          <div className="col-3"></div>
          <div className="col-6">
            <div className='text-danger d-flex justify-content-center align-items-center w-100 h-100 flex-column'>
              <p></p>
               <button onClick={()=> navigate("/dashboard")} className='btn btn-primary '>Manage Job</button>
            </div>


          </div>
          <div className="col-3"></div>
        </div>
      </div>
    </>
  )
}

export default Home