import React from 'react'
import Layout from './common/Layout'
import Slidebar from './common/Slidebar'
import { Link } from 'react-router-dom'

const Sample = () => {
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Any Title</h4>
            <Link to="" className='btn btn-primary'>Button</Link>
          </div>
          <div className="col-md-3">
            <Slidebar />
          </div>

          <div className="col-md-9">
             
             <div className="card shadow">
                <div className="card-body p-4">
                       
                </div>
             </div>

          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Sample
