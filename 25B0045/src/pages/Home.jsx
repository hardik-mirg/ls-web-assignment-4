import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../context/AuthContext';
import { Activity, Heart, Baby, Bone, Phone, ShieldCheck, Award, Clock } from 'lucide-react';
import './Home.css';

const iconMap = {
  Activity: Activity,
  Heart: Heart,
  Baby: Baby,
  Bone: Bone,
};

const Home = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/departments/`)
      .then((res) => res.json())
      .then((data) => {
        setDepartments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching departments:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="badge">Your Health, Our Priority</span>
            <h1>Exceptional Medical Care You Can Trust</h1>
            <p>
              CityCare Hospital provides high-quality, compassionate healthcare services, 
              utilizing the latest clinical technologies and a patient-first approach.
            </p>
            <div className="hero-actions">
              <Link to="/booking" className="btn btn-primary">Book Appointment</Link>
              <Link to="/doctors" className="btn btn-secondary">Find a Doctor</Link>
            </div>
          </div>
          <div className="hero-banner">
            <div className="emergency-alert">
              <Phone size={24} className="pulse-icon" />
              <div>
                <h4>Emergency Contact 24/7</h4>
                <p className="phone-num">+91 1234512345</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="highlights-section container">
        <div className="grid grid-3">
          <div className="highlight-card card">
            <Award className="highlight-icon" size={36} />
            <h3>Qualified Doctors</h3>
            <p>Our staff includes board-certified experts across all major clinical fields.</p>
          </div>
          <div className="highlight-card card">
            <ShieldCheck className="highlight-icon" size={36} />
            <h3>Advanced Care</h3>
            <p>Equipped with state-of-the-art diagnostics and inpatient/outpatient suites.</p>
          </div>
          <div className="highlight-card card">
            <Clock className="highlight-icon" size={36} />
            <h3>24/7 Availability</h3>
            <p>Our emergency services and critical care units are fully staffed round-the-clock.</p>
          </div>
        </div>
      </section>

      <section className="departments-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Departments</h2>
            <p>Providing specialized services tailored to your clinical needs</p>
          </div>

          {loading ? (
            <div className="loading-spinner">Loading departments...</div>
          ) : (
            <div className="grid grid-4">
              {departments.map((dept) => {
                const IconComponent = iconMap[dept.icon] || Activity;
                return (
                  <div key={dept.id} className="dept-card card">
                    <div className="dept-icon-wrapper">
                      <IconComponent size={28} className="dept-icon" />
                    </div>
                    <h3>{dept.name}</h3>
                    <p>{dept.description}</p>
                    <Link to={`/doctors?department=${dept.id}`} className="dept-link">
                      Find Doctors &rarr;
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
