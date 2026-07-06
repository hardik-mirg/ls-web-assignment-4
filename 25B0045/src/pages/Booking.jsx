import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuth, API_URL } from '../context/AuthContext';
import { CalendarCheck, ShieldAlert, CheckCircle } from 'lucide-react';
import './Booking.css';

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM"
];

const Booking = () => {
  const { user, token } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const preselectedDoctorId = searchParams.get('doctor') || '';

  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    doctor: preselectedDoctorId,
    patient_name: user ? `${user.first_name} ${user.last_name}`.trim() || user.username : '',
    patient_email: user ? user.email : '',
    patient_phone: '',
    date: '',
    time_slot: '',
    reason: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/doctors/`)
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error('Error fetching doctors:', err));
  }, []);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        patient_name: prev.patient_name || `${user.first_name} ${user.last_name}`.trim() || user.username,
        patient_email: prev.patient_email || user.email,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const headers = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Token ${token}`;
    }

    try {
      const res = await fetch(`${API_URL}/appointments/`, {
        method: 'POST',
        headers,
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        const errorMsg = data.time_slot 
          ? data.time_slot[0] 
          : Object.values(data).flat().join(' ') || 'Failed to book appointment';
        throw new Error(errorMsg);
      }

      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container booking-container">
        <div className="success-card card text-center">
          <CheckCircle className="success-icon" size={60} />
          <h2>Appointment Request Sent!</h2>
          <p>
            Your appointment has been successfully requested. 
            {user ? (
              <span> You can track the status in your dashboard.</span>
            ) : (
              <span> We will contact you at {formData.patient_email} for confirmation.</span>
            )}
          </p>
          <div className="success-actions">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary">Login to Track</Link>
                <Link to="/" className="btn btn-secondary">Back to Home</Link>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container booking-container">
      <div className="booking-grid">
        <div className="booking-form-wrapper card">
          <div className="booking-header">
            <CalendarCheck className="booking-icon" size={32} />
            <h2>Book an Appointment</h2>
            <p>Schedule a consult with one of our clinical specialists</p>
          </div>

          {!user && (
            <div className="info-banner">
              <ShieldAlert size={20} />
              <p>
                <strong>Booking as Guest:</strong> Create an account or log in to track 
                your visit history and manage appointments online. <Link to="/login">Login here</Link>.
              </p>
            </div>
          )}

          {error && <div className="error-banner">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="doctor">Select Doctor</label>
              <select
                id="doctor"
                name="doctor"
                className="form-control"
                value={formData.doctor}
                onChange={handleChange}
                required
              >
                <option value="">-- Choose a doctor --</option>
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    Dr. {doc.name} ({doc.specialty} - {doc.department_name})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label htmlFor="date">Appointment Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  className="form-control"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time_slot">Preferred Time Slot</label>
                <select
                  id="time_slot"
                  name="time_slot"
                  className="form-control"
                  value={formData.time_slot}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choose a slot --</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="patient_name">Patient's Full Name</label>
              <input
                type="text"
                id="patient_name"
                name="patient_name"
                className="form-control"
                value={formData.patient_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label htmlFor="patient_email">Email Address</label>
                <input
                  type="email"
                  id="patient_email"
                  name="patient_email"
                  className="form-control"
                  value={formData.patient_email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="patient_phone">Phone Number</label>
                <input
                  type="tel"
                  id="patient_phone"
                  name="patient_phone"
                  className="form-control"
                  placeholder="e.g., +15551234567"
                  value={formData.patient_phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reason">Reason for Visit / Symptoms</label>
              <textarea
                id="reason"
                name="reason"
                rows="3"
                className="form-control"
                placeholder="Describe your health symptoms or reason for consulting the doctor..."
                value={formData.reason}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary booking-submit-btn" disabled={loading}>
              {loading ? 'Booking Appointment...' : 'Submit Booking Request'}
            </button>
          </form>
        </div>

        <div className="booking-info-sidebar">
          <div className="info-card card">
            <h3>Important Information</h3>
            <ul className="info-bullets">
              <li>Please arrive 15 minutes prior to your scheduled time slot to complete initial vitals checks.</li>
              <li>Bring a valid photo ID and any insurance information/cards.</li>
              <li>If you need to cancel or reschedule, please do so at least 24 hours in advance via your dashboard.</li>
              <li>For immediate emergencies, please skip booking and call our emergency line directly.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
