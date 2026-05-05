import React from 'react'
import Spinner from 'react-bootstrap/Spinner';

function Error() {

    
  return (
    <div>


          <h1>!!!!!!!!!!!!!!!!!!!!OOPSSS!!!!!!!!!!!!!!</h1>
        <h2>Something Went Wrong</h2>
        <h2>Please Try Again</h2>
       <Spinner animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
    </div>
  )
}

export default Error
