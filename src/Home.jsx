import React from 'react';

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Left: Image */}
        <h1 className='fs-1 text-center text-underline text-dark fw-bold'>UrbanWell Health Center</h1>
        <div className="col-md-6">
          <img 
            src="https://img.pikbest.com/png-images/20241019/creative-doctor-logo-vector-design_10974091.png!sw800"
            className="img-fluid rounded"/>
        </div>

        {/* Right: Text */}
        <div className="col-md-6">
          <h3 className='text-primary'>Specialties</h3>
          <p className='fs-3'>
          Cardiology <br />
          General Medicine <br />
          Pulmonology <br />
            Neurology <br />
            Orthopedic <br />
            Gastroenterology 
          </p>
        </div>
      </div>
      <div className="row">
        {/* Patient Section */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title">Patient Services</h3>
              <p className="card-text">
                Access your medical records, book appointments, and view prescriptions.
              </p>
              <a href="/patients" className="btn btn-primary">Go to Patient Portal</a>
            </div>
          </div>
        </div>

        {/* Doctor Section */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title">Doctor Dashboard</h3>
              <p className="card-text">
                Manage appointments, view patient history, and update treatment plans.
              </p>
              <a href="/doctors" className="btn btn-success">Go to Doctor Dashboard</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}