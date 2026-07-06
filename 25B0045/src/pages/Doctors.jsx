import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { API_URL } from '../context/AuthContext';
import { Calendar, Mail, Phone, Filter } from 'lucide-react';
import './Doctors.css';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  
  const selectedDeptId = searchParams.get('department') || '';

  useEffect(() => {
    fetch(`${API_URL}/departments/`)
      .then((res) => res.json())
      .then((data) => setDepartments(data))
      .catch((err) => console.error('Error fetching departments:', err));
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = selectedDeptId 
      ? `${API_URL}/doctors/?department=${selectedDeptId}` 
      : `${API_URL}/doctors/`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching doctors:', err);
        setLoading(false);
      });
  }, [selectedDeptId]);

  const handleDeptChange = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ department: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="container doctors-container">
      <div className="doctors-header">
        <div>
          <h2>Our Doctors & Specialists</h2>
          <p>Find qualified professionals across clinical disciplines</p>
        </div>
        <div className="filter-wrapper">
          <Filter size={18} className="filter-icon" />
          <select 
            className="form-control filter-select"
            value={selectedDeptId}
            onChange={handleDeptChange}
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">Loading doctor listings...</div>
      ) : doctors.length === 0 ? (
        <div className="no-results card">
          <h3>No Doctors Found</h3>
          <p>We couldn't find any doctor listings matching the selected criteria.</p>
        </div>
      ) : (
        <div className="grid grid-3">
          {doctors.map((doc) => (
            <div key={doc.id} className="doctor-card card">
              <div className="doctor-image-wrapper">
                <img 
                  src={doc.photo_url || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80'} 
                  alt={doc.name} 
                  className="doctor-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80';
                  }}
                />
              </div>
              <div className="doctor-info">
                <span className="doctor-specialty">{doc.specialty}</span>
                <h3>Dr. {doc.name}</h3>
                <span className="doctor-dept">{doc.department_name}</span>
                
                <div className="doctor-details">
                  <div className="detail-item">
                    <Calendar size={15} />
                    <span>{doc.availability}</span>
                  </div>
                  {doc.email && (
                    <div className="detail-item">
                      <Mail size={15} />
                      <span>{doc.email}</span>
                    </div>
                  )}
                  {doc.phone && (
                    <div className="detail-item">
                      <Phone size={15} />
                      <span>{doc.phone}</span>
                    </div>
                  )}
                </div>

                <Link 
                  to={`/booking?doctor=${doc.id}`} 
                  className="btn btn-primary book-btn"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Doctors;
