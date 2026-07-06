import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, API_URL } from '../context/AuthContext';
import { Calendar, User, ClipboardList, CheckCircle2, XCircle, Clock } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user, token, loading: authLoading } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  const fetchAppointments = () => {
    if (!token) return;
    setLoading(true);
    fetch(`${API_URL}/appointments/`, {
      headers: {
        'Authorization': `Token ${token}`,
      },
    })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Failed to load appointments');
      })
      .then((data) => {
        setAppointments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAppointments();
  }, [token]);

  const updateStatus = async (id, status) => {
    setActionLoading(id);
    try {
      const res = await fetch(`${API_URL}/appointments/${id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || 'Could not update status');
      }

      fetchAppointments();
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return <span className="badge-status success"><CheckCircle2 size={14} /> Confirmed</span>;
      case 'CANCELLED':
        return <span className="badge-status danger"><XCircle size={14} /> Cancelled</span>;
      default:
        return <span className="badge-status warning"><Clock size={14} /> Pending</span>;
    }
  };

  if (authLoading || loading) {
    return <div className="container dashboard-container text-center"><p>Loading dashboard...</p></div>;
  }

  if (!user) return null;

  return (
    <div className="container dashboard-container">
      <div className="dashboard-header card">
        <div className="user-profile-summary">
          <div className="profile-icon">
            <User size={30} />
          </div>
          <div>
            <h1>Hello, {user.first_name || user.username}!</h1>
            <p>Welcome to your {user.is_staff ? 'Staff Management Portal' : 'Patient Care Dashboard'}</p>
          </div>
        </div>
        <div className="header-actions">
          {!user.is_staff && (
            <Link to="/booking" className="btn btn-primary">Book New Appointment</Link>
          )}
        </div>
      </div>

      <div className="dashboard-content">
        <div className="section-title">
          <ClipboardList size={22} />
          <h2>{user.is_staff ? 'Hospital Appointment Bookings' : 'My Scheduled Appointments'}</h2>
        </div>

        {appointments.length === 0 ? (
          <div className="empty-appointments card text-center">
            <Calendar size={48} className="empty-icon" />
            <h3>No appointments scheduled</h3>
            {user.is_staff ? (
              <p>There are currently no appointments registered in the system.</p>
            ) : (
              <>
                <p>You have not booked any appointments yet.</p>
                <Link to="/booking" className="btn btn-primary mt-3">Book Your First Consult</Link>
              </>
            )}
          </div>
        ) : (
          <div className="appointments-list">
            {appointments.map((appt) => (
              <div key={appt.id} className="appointment-item card">
                <div className="appt-info-main">
                  <div className="appt-date-box">
                    <span className="month">{new Date(appt.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                    <span className="day">{new Date(appt.date).getDate()}</span>
                    <span className="year">{new Date(appt.date).getFullYear()}</span>
                  </div>
                  <div className="appt-details">
                    <span className="appt-time">{appt.time_slot}</span>
                    <h3>Dr. {appt.doctor_name}</h3>
                    <span className="appt-spec">{appt.doctor_specialty} ({appt.department_name})</span>
                    
                    <div className="patient-meta">
                      <p><strong>Patient:</strong> {appt.patient_name}</p>
                      <p><strong>Phone:</strong> {appt.patient_phone} | <strong>Email:</strong> {appt.patient_email}</p>
                      {appt.reason && <p className="appt-reason"><strong>Reason:</strong> "{appt.reason}"</p>}
                    </div>
                  </div>
                </div>

                <div className="appt-actions-status">
                  {getStatusBadge(appt.status)}

                  <div className="appt-actions">
                    {user.is_staff ? (
                      <>
                        {appt.status === 'PENDING' && (
                          <button 
                            onClick={() => updateStatus(appt.id, 'CONFIRMED')}
                            className="btn btn-primary btn-sm"
                            disabled={actionLoading === appt.id}
                          >
                            Approve
                          </button>
                        )}
                        {appt.status !== 'CANCELLED' && (
                          <button 
                            onClick={() => updateStatus(appt.id, 'CANCELLED')}
                            className="btn btn-danger btn-sm"
                            disabled={actionLoading === appt.id}
                          >
                            Cancel
                          </button>
                        )}
                      </>
                    ) : (
                      <>
                        {appt.status !== 'CANCELLED' && (
                          <button 
                            onClick={() => updateStatus(appt.id, 'CANCELLED')}
                            className="btn btn-danger btn-sm"
                            disabled={actionLoading === appt.id}
                          >
                            Cancel Appointment
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
