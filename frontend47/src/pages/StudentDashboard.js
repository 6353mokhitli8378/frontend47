import React, { useState, useEffect } from 'react';
import './Student.css';

const Student = ({ userData, onLogout }) => {
  const [currentModule, setCurrentModule] = useState('');
  const [currentProgram, setCurrentProgram] = useState('');
  const [currentYear, setCurrentYear] = useState('');
  const [currentWeek, setCurrentWeek] = useState(1);
  const [attendance, setAttendance] = useState(
    Array.from({ length: 12 }, (_, weekIndex) => ({
      week: weekIndex + 1,
      modules: {}
    }))
  );

  const [challengeReport, setChallengeReport] = useState({
    issue: '',
    description: ''
  });

  const [ratingData, setRatingData] = useState({
    lecturer: '',
    module: '',
    rating: 0,
    comments: ''
  });

  // State for approved timetables from API
  const [approvedTimetables, setApprovedTimetables] = useState([]);
  const [availablePrograms, setAvailablePrograms] = useState({});

  // API Base URL
  const API_BASE_URL = 'https://luct-backend-1-0ph4.onrender.com/api';

  // FICT Programs Data
  const fictPrograms = {
    DMSE: {
      name: "Digital Media Software Engineering",
      years: {
        DMSEY1S1: { name: "Year 1 Semester 1" },
        DMSEY2S1: { name: "Year 2 Semester 1" },
        DMSEY3S1: { name: "Year 3 Semester 1" }
      }
    },
    DIT: { 
      name: "Diploma in Information Technology", 
      years: {
        DITY1S1: { name: "Year 1 Semester 1" },
        DITY2S1: { name: "Year 2 Semester 1" },
        DITY3S1: { name: "Year 3 Semester 1" }
      }
    },
    DBIT: { 
      name: "Diploma in Business Information Technology", 
      years: {
        DBITY1S1: { name: "Year 1 Semester 1" },
        DBITY2S1A: { name: "Year 2 Semester 1 (A)" },
        DBITY2S1B: { name: "Year 2 Semester 1 (B)" },
        DBITY3S1: { name: "Year 3 Semester 1" }
      }
    },
    CBIT: { 
      name: "Certificate in Business Information Technology", 
      years: {
        CBITY1S1: { name: "Year 1 Semester 1 (A)" }
      }
    },
    BSCSM: { 
      name: "BSc in Social Media", 
      years: {
        BSCSMY1S1: { name: "Year 1 Semester 1" },
        BSCSMY1S2: { name: "Year 1 Semester 2 (A)" },
        BSCSMY1S2B: { name: "Year 1 Semester 2 (B)" },
        BSCSMY2S1: { name: "Year 2 Semester 1 (A)" },
        BSCSMY2S1B: { name: "Year 2 Semester 1 (B)" },
        BSCSMY3S1: { name: "Year 3 Semester 1" },
        BSCSMY4S1: { name: "Year 4 Semester 1" }
      }
    },
    BSCIT: { 
      name: "BSc in Information Technology", 
      years: {
        BSCITY1S1: { name: "Year 1 Semester 1" },
        BSCITY2S1: { name: "Year 2 Semester 1" },
        BSCITY3S1: { name: "Year 3 Semester 1" },
        BSCITY4S1: { name: "Year 4 Semester 1" }
      }
    },
    BSCBIT: { 
      name: "BSc in Business Information Technology", 
      years: {
        BSCBITY1S1: { name: "Year 1 Semester 1" },
        BSCBITY2S1: { name: "Year 2 Semester 1" },
        BSCBITY3S1: { name: "Year 3 Semester 1" }
      }
    }
  };

  // Helper function to get auth headers
  const getAuthHeaders = () => {
    const token = userData?.sessionToken || userData?.token;
    if (!token) {
      console.warn('No authentication token found');
      return {
        'Content-Type': 'application/json'
      };
    }
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  // Fetch approved timetables when component mounts
  useEffect(() => {
    if (userData) {
      fetchApprovedTimetables();
      fetchAvailablePrograms();
    }
  }, [userData]);

  // Fetch approved timetables from API
  const fetchApprovedTimetables = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/student/timetables`, {
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      if (data.success) {
        setApprovedTimetables(data.data);
      } else if (data.error && data.error.includes('token')) {
        alert('Session expired. Please login again.');
        onLogout();
      }
    } catch (error) {
      console.error('Error fetching timetables:', error);
      if (error.message.includes('token') || error.message.includes('401')) {
        alert('Authentication error. Please login again.');
        onLogout();
      }
    }
  };

  // Fetch available programs from API
  const fetchAvailablePrograms = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/student/timetable-programs`, {
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      if (data.success) {
        setAvailablePrograms(data.data);
      }
    } catch (error) {
      console.error('Error fetching programs:', error);
    }
  };

  const handleModuleAttendance = (weekIndex, moduleKey, isPresent) => {
    const updatedAttendance = [...attendance];
    if (!updatedAttendance[weekIndex].modules) {
      updatedAttendance[weekIndex].modules = {};
    }
    updatedAttendance[weekIndex].modules[moduleKey] = isPresent;
    setAttendance(updatedAttendance);
  };

  const getModuleAttendance = (weekIndex, moduleKey) => {
    return attendance[weekIndex]?.modules?.[moduleKey] ?? null;
  };

  // API: Submit challenge report
  const submitChallengeReport = async () => {
    if (!challengeReport.issue || !challengeReport.description) {
      alert('Please fill in both issue and description!');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/student/challenges`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          studentId: userData?.id || userData?.studentId || 'student123',
          program: currentProgram,
          challenge: challengeReport.issue,
          description: challengeReport.description
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        alert('Challenge report submitted to Principal Lecturer!\n\nYour challenge has been sent directly to the Principal Lecturer for review and action.');
        setChallengeReport({ issue: '', description: '' });
      } else {
        alert('Error submitting challenge: ' + data.error);
      }
    } catch (error) {
      console.error('Error submitting challenge:', error);
      alert('Error submitting challenge. Please try again.');
    }
  };

  // API: Submit lecturer rating
  const submitRating = async () => {
    if (!ratingData.lecturer || !ratingData.module || !ratingData.rating) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/student/lecturer-ratings`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          studentId: userData?.id || userData?.studentId || 'student123',
          lecturerName: ratingData.lecturer,
          rating: ratingData.rating,
          feedback: ratingData.comments,
          program: currentProgram,
          module: ratingData.module
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        alert(`Rating submitted!\n\nLecturer: ${ratingData.lecturer}\nModule: ${ratingData.module}\nRating: ${ratingData.rating}/5\n\nYour rating has been recorded and is available in the Principal Lecturer portal.`);
        setRatingData({
          lecturer: '',
          module: '',
          rating: 0,
          comments: ''
        });
      } else {
        alert('Error submitting rating: ' + data.error);
      }
    } catch (error) {
      console.error('Error submitting rating:', error);
      alert('Error submitting rating. Please try again.');
    }
  };

  const handleChallengeChange = (e) => {
    const { name, value } = e.target;
    setChallengeReport(prev => ({ ...prev, [name]: value }));
  };

  // Add ratings functions
  const handleRatingChange = (e) => {
    const { name, value } = e.target;
    setRatingData(prev => ({ ...prev, [name]: value }));
  };

  const handleStarClick = (rating) => {
    setRatingData(prev => ({ ...prev, rating }));
  };

  const renderGridTimetable = (weekIndex) => {
    if (!currentProgram || !currentYear) return null;
    
    const approvedTimetable = approvedTimetables.find(
      t => t.program === currentProgram && t.year === currentYear
    );

    if (!approvedTimetable) {
      return (
        <div className="timetable-container">
          <p>No approved timetable available for {fictPrograms[currentProgram]?.name} - {fictPrograms[currentProgram]?.years[currentYear]?.name}.</p>
          <p>Please check back later or contact your program leader.</p>
        </div>
      );
    }

    const timetable = approvedTimetable.timetable;
    const timeSlots = ['08:30 - 10:30', '10:30 - 12:30', '12:30 - 14:30', '14:30 - 16:30'];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    const gridData = days.map(day => {
      const dayClasses = {};
      timeSlots.forEach(time => {
        dayClasses[time] = timetable.filter(session => 
          session.day === day && session.time === time && session.subject !== '-'
        );
      });
      return { day, classes: dayClasses };
    });

    return (
      <div className="timetable-container">
        <h4>
          {fictPrograms[currentProgram].name} - {fictPrograms[currentProgram].years[currentYear].name} - Week {weekIndex + 1}
          <br />
          <small>
            ✓ Approved Timetable - Last updated: {new Date(approvedTimetable.approvedAt).toLocaleDateString()}
          </small>
        </h4>
        <table className="timetable-grid">
          <thead>
            <tr>
              <th className="time-header">Time/Day</th>
              {timeSlots.map((time, index) => (
                <th key={index} className="timetable-header">{time}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {gridData.map((dayData, dayIndex) => (
              <tr key={dayIndex}>
                <td className="day-header">{dayData.day}</td>
                {timeSlots.map((time, timeIndex) => (
                  <td key={timeIndex} className="timetable-cell">
                    {dayData.classes[time].map((session, sessionIndex) => {
                      const moduleKey = `${session.day}-${session.time}-${session.subject}`;
                      const attendanceStatus = getModuleAttendance(weekIndex, moduleKey);
                      
                      return (
                        <div key={sessionIndex} className={`subject-cell ${!session.subject ? 'empty-slot' : ''}`}>
                          <div>
                            <strong>
                              {session.subject || 'Available Slot'}
                            </strong>
                          </div>
                          <div>
                            {session.location} {session.lecturer && `- ${session.lecturer}`}
                          </div>
                          <div className="attendance-slot">
                            <label>
                              <input
                                type="radio"
                                name={`attendance-${moduleKey}-${weekIndex}`}
                                checked={attendanceStatus === true}
                                onChange={() => handleModuleAttendance(weekIndex, moduleKey, true)}
                                className="checkbox"
                              />
                              <span className={attendanceStatus === true ? 'present-slot' : ''}>Present</span>
                            </label>
                            <label>
                              <input
                                type="radio"
                                name={`attendance-${moduleKey}-${weekIndex}`}
                                checked={attendanceStatus === false}
                                onChange={() => handleModuleAttendance(weekIndex, moduleKey, false)}
                                className="checkbox"
                              />
                              <span className={attendanceStatus === false ? 'absent-slot' : ''}>Absent</span>
                            </label>
                          </div>
                        </div>
                      );
                    })}
                    {dayData.classes[time].length === 0 && (
                      <div>No class</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderMonitoringTimetable = () => {
    if (!currentProgram || !currentYear) {
      return (
        <div className="monitoring-container">
          <p>Please select your program and year to view timetable and mark attendance.</p>
          {approvedTimetables.length > 0 && (
            <div className="available-timetables">
              <h5>Available Approved Timetables:</h5>
              <div className="timetable-tags">
                {approvedTimetables.map((timetable, index) => (
                  <span key={index} className="timetable-tag">
                    {timetable.program} - {timetable.year}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div>
        <div className="week-navigation">
          <button 
            className="week-button"
            onClick={() => setCurrentWeek(prev => Math.max(1, prev - 1))}
            disabled={currentWeek === 1}
          >
            Previous Week
          </button>
          <h3>Week {currentWeek} of 12</h3>
          <button 
            className="week-button"
            onClick={() => setCurrentWeek(prev => Math.min(12, prev + 1))}
            disabled={currentWeek === 12}
          >
            Next Week
          </button>
        </div>
        
        {renderGridTimetable(currentWeek - 1)}
        
        <div className="week-buttons">
          {Array.from({ length: 12 }, (_, i) => (
            <button
              key={i}
              className={`week-button ${currentWeek === i + 1 ? 'active' : ''}`}
              onClick={() => setCurrentWeek(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderRatings = () => {
    return (
      <div className="ratings-container">
        <h3>Rate Your Lecturer</h3>
        
        <div className="info-box">
          <strong>📊 Rating Submission Information:</strong>
          <p>Your ratings are sent directly to the Principal Lecturer for review.</p>
        </div>

        <div className="form-group">
          <label className="label">Lecturer Name *</label>
          <input
            type="text"
            name="lecturer"
            value={ratingData.lecturer}
            onChange={handleRatingChange}
            placeholder="Enter lecturer's name"
            className="input"
            required
          />
        </div>
        <div className="form-group">
          <label className="label">Module Name *</label>
          <input
            type="text"
            name="module"
            value={ratingData.module}
            onChange={handleRatingChange}
            placeholder="Enter module name"
            className="input"
            required
          />
        </div>
        <div className="form-group">
          <label className="label">Rating *</label>
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star ${star <= ratingData.rating ? 'filled' : ''}`}
                onClick={() => handleStarClick(star)}
              >
                ⭐
              </span>
            ))}
          </div>
          <div className="rating-text">
            {ratingData.rating ? `Selected: ${ratingData.rating} star(s)` : 'Click stars to rate'}
          </div>
        </div>
        <div className="form-group">
          <label className="label">Comments (Optional)</label>
          <textarea
            name="comments"
            value={ratingData.comments}
            onChange={handleRatingChange}
            placeholder="Any additional comments about the lecturer..."
            className="textarea"
            rows="4"
          />
        </div>
        <button 
          className="button"
          onClick={submitRating}
        >
          Submit Rating to Principal Lecturer
        </button>
      </div>
    );
  };

  const renderChallengesModule = () => {
    return (
      <div className="challenges-container">
        <h3>Report Challenges</h3>
        
        <div className="info-box">
          <strong>🚨 Challenge Reporting Information:</strong>
          <p>Your challenges are sent directly to the Principal Lecturer for immediate attention and resolution.</p>
        </div>

        <div className="form-group">
          <label className="label">Issue *</label>
          <input
            type="text"
            name="issue"
            value={challengeReport.issue}
            onChange={handleChallengeChange}
            placeholder="Brief description of the issue"
            className="input"
            required
          />
        </div>
        <div className="form-group">
          <label className="label">Description *</label>
          <textarea
            name="description"
            value={challengeReport.description}
            onChange={handleChallengeChange}
            placeholder="Detailed description of the challenge"
            className="textarea"
            required
          />
        </div>
        <button 
          className="button"
          onClick={submitChallengeReport}
        >
          Submit Challenge to Principal Lecturer
        </button>
      </div>
    );
  };

  return (
    <div className="container">
      <div className="header-bar">
        <h2>Student Portal</h2>
        <div className="user-info">
          <span>Welcome, {userData?.email}</span>
          <button 
            className="logout-button"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </div>
      
      <div className="module-buttons">
        <button 
          className={`button ${currentModule === 'monitoring' ? 'active' : ''}`}
          onClick={() => setCurrentModule('monitoring')}
        >
          Monitoring & Timetable
        </button>
        <button 
          className={`button ${currentModule === 'ratings' ? 'active' : ''}`}
          onClick={() => setCurrentModule('ratings')}
        >
          Ratings
        </button>
        <button 
          className={`button ${currentModule === 'challenges' ? 'active' : ''}`}
          onClick={() => setCurrentModule('challenges')}
        >
          Challenges
        </button>
      </div>

      {currentModule === 'monitoring' && (
        <div>
          <div className="program-selection">
            <h4>Select Your Program and Year:</h4>
            <div className="program-buttons">
              {Object.keys(fictPrograms).map(program => (
                <button
                  key={program}
                  className={`button ${currentProgram === program ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentProgram(program);
                    setCurrentYear('');
                    setCurrentWeek(1);
                  }}
                >
                  {fictPrograms[program].name}
                </button>
              ))}
            </div>

            {currentProgram && Object.keys(fictPrograms[currentProgram].years).length > 0 && (
              <div className="year-selection">
                <h5>Select Year and Semester:</h5>
                <div className="year-buttons">
                  {Object.keys(fictPrograms[currentProgram].years).map(year => (
                    <button
                      key={year}
                      className={`button ${currentYear === year ? 'active' : ''}`}
                      onClick={() => {
                        setCurrentYear(year);
                        setCurrentWeek(1);
                      }}
                    >
                      {fictPrograms[currentProgram].years[year].name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {renderMonitoringTimetable()}
        </div>
      )}

      {currentModule === 'ratings' && renderRatings()}

      {currentModule === 'challenges' && renderChallengesModule()}
    </div>
  );
};

export default Student;
