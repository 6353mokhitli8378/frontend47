import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from "../contexts/AuthContext";

const Lecturer = () => {
  const [currentModule, setCurrentModule] = useState('');
  const [monitoringData, setMonitoringData] = useState({
    studentBehavior: '',
    attendanceNotes: ''
  });
  const [ratingData, setRatingData] = useState({
    studentId: '',
    studentName: '',
    performanceRating: '',
    comments: ''
  });
  const [challengeData, setChallengeData] = useState({
    issue: '',
    description: ''
  });
  const [weeklyReportData, setWeeklyReportData] = useState({
    className: '',
    universityName: '',
    actualStudents: '',
    status: '',
    actualLectureTime: '',
    courseLevel: '',
    topicsCovered: Array(6).fill(false),
    tict: {
      classNameConfused: '',
      className: '',
      universityName: '',
      students: Array(3).fill({ name: '', number: '' })
    },
    crf2025: {
      actualStudents: '',
      status: '',
      gradeOne: '',
      uncoverVoyager: '',
      student: '',
      studentNumber: ''
    },
    mms: {
      actualLectureTime: '',
      status: '',
      gradeThree: '',
      uncoverVoyager: '',
      student: '',
      studentNumber: ''
    },
    senbhy: {
      actualCourseLevel: '',
      topics: Array(4).fill(false)
    }
  });

  const { user } = useAuth();

  const handleInputChange = (setter) => (e) => {
    const { name, value } = e.target;
    setter(prev => ({ ...prev, [name]: value }));
  };

  const handleNestedInputChange = (section, field) => (e) => {
    const value = e.target.value;
    setWeeklyReportData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleStudentDataChange = (section, index, field) => (e) => {
    const value = e.target.value;
    setWeeklyReportData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        students: prev[section].students.map((student, i) => 
          i === index ? { ...student, [field]: value } : student
        )
      }
    }));
  };

  const handleCheckboxChange = (section, index) => (e) => {
    const checked = e.target.checked;
    setWeeklyReportData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        topics: prev[section].topics.map((topic, i) => i === index ? checked : topic)
      }
    }));
  };

  // Submit Monitoring Data to Principal Lecturer
  const submitMonitoringData = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('https://luct-backend-1-3o8u.onrender.com/api/lecturer/monitoring', 
        monitoringData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      alert('Monitoring data submitted to Principal Lecturer!');
      setMonitoringData({ studentBehavior: '', attendanceNotes: '' });
    } catch (error) {
      console.error('Error submitting monitoring data:', error);
      alert('Failed to submit monitoring data');
    }
  };

  // Submit Rating to Student
  const submitRatingData = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('https://luct-backend-1-3o8u.onrender.com/api/lecturer/ratings', 
        ratingData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      alert(`Rating submitted for student ${ratingData.studentName}!`);
      setRatingData({ studentId: '', studentName: '', performanceRating: '', comments: '' });
    } catch (error) {
      console.error('Error submitting rating:', error);
      alert('Failed to submit rating');
    }
  };

  // Submit Challenges to Principal Lecturer
  const submitChallengeData = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('https://luct-backend-1-3o8u.onrender.com/api/lecturer/challenges', 
        challengeData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      alert('Challenge report submitted to Principal Lecturer!');
      setChallengeData({ issue: '', description: '' });
    } catch (error) {
      console.error('Error submitting challenge:', error);
      alert('Failed to submit challenge report');
    }
  };

  // Submit Weekly Report to Principal Lecturer
  const submitWeeklyReport = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('https://luct-backend-1-3o8u.onrender.com/api/lecturer/weekly-reports', 
        weeklyReportData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      alert('Weekly report submitted to Principal Lecturer!');
      setWeeklyReportData({
        className: '',
        universityName: '',
        actualStudents: '',
        status: '',
        actualLectureTime: '',
        courseLevel: '',
        topicsCovered: Array(6).fill(false),
        tict: {
          classNameConfused: '',
          className: '',
          universityName: '',
          students: Array(3).fill({ name: '', number: '' })
        },
        crf2025: {
          actualStudents: '',
          status: '',
          gradeOne: '',
          uncoverVoyager: '',
          student: '',
          studentNumber: ''
        },
        mms: {
          actualLectureTime: '',
          status: '',
          gradeThree: '',
          uncoverVoyager: '',
          student: '',
          studentNumber: ''
        },
        senbhy: {
          actualCourseLevel: '',
          topics: Array(4).fill(false)
        }
      });
    } catch (error) {
      console.error('Error submitting weekly report:', error);
      alert('Failed to submit weekly report');
    }
  };

  const styles = {
    container: {
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh'
    },
    header: {
      textAlign: 'center',
      color: '#2c3e50',
      marginBottom: '2rem'
    },
    moduleButtons: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      marginBottom: '2rem',
      flexWrap: 'wrap'
    },
    moduleBtn: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#ecf0f1',
      color: '#2c3e50',
      border: '1px solid #bdc3c7',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'all 0.3s ease'
    },
    activeModuleBtn: {
      backgroundColor: '#3498db',
      color: 'white',
      border: '1px solid #3498db'
    },
    formContainer: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      border: '1px solid #ddd'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: 'bold',
      color: '#2c3e50'
    },
    input: {
      width: '100%',
      padding: '0.75rem',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '1rem',
      boxSizing: 'border-box'
    },
    textarea: {
      width: '100%',
      padding: '0.75rem',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '1rem',
      resize: 'vertical',
      minHeight: '100px',
      boxSizing: 'border-box'
    },
    submitBtn: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#27ae60',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'background-color 0.3s ease'
    },
    sectionContainer: {
      marginBottom: '2rem',
      border: '2px solid #333',
      padding: '1rem',
      borderRadius: '4px',
      backgroundColor: '#f9f9f9'
    },
    sectionHeader: {
      marginBottom: '1rem',
      fontSize: '1.2rem',
      fontWeight: 'bold',
      borderBottom: '1px solid #333',
      paddingBottom: '0.5rem'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '1rem',
      border: '1px solid #333'
    },
    tableHeader: {
      border: '1px solid #333',
      padding: '0.5rem',
      textAlign: 'left',
      backgroundColor: '#e0e0e0'
    },
    tableCell: {
      border: '1px solid #333',
      padding: '0.5rem'
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Lecturer Portal - Welcome, {user?.name}</h2>
      
      <div style={styles.moduleButtons}>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'monitoring' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('monitoring')}
        >
          Monitoring
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'rating' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('rating')}
        >
          Rating
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'challenges' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('challenges')}
        >
          Challenges
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'weekly' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('weekly')}
        >
          Weekly Reports
        </button>
      </div>

      {currentModule === 'monitoring' && (
        <div style={styles.formContainer}>
          <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Student Monitoring</h3>
          <div style={styles.formGroup}>
            <label style={styles.label}>Student Behavior Notes</label>
            <textarea
              name="studentBehavior"
              value={monitoringData.studentBehavior}
              onChange={handleInputChange(setMonitoringData)}
              placeholder="Notes on student behavior"
              rows="4"
              style={styles.textarea}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Attendance Notes</label>
            <textarea
              name="attendanceNotes"
              value={monitoringData.attendanceNotes}
              onChange={handleInputChange(setMonitoringData)}
              placeholder="Notes on attendance patterns"
              rows="4"
              style={styles.textarea}
            />
          </div>
          <button 
            style={styles.submitBtn}
            onClick={submitMonitoringData}
          >
            Submit Monitoring Data to Principal Lecturer
          </button>
        </div>
      )}

      {currentModule === 'rating' && (
        <div style={styles.formContainer}>
          <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Student Performance Rating</h3>
          <div style={styles.formGroup}>
            <label style={styles.label}>Student ID</label>
            <input
              type="text"
              name="studentId"
              value={ratingData.studentId}
              onChange={handleInputChange(setRatingData)}
              placeholder="Enter student ID"
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Student Name</label>
            <input
              type="text"
              name="studentName"
              value={ratingData.studentName}
              onChange={handleInputChange(setRatingData)}
              placeholder="Enter student name"
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Performance Rating (1-10)</label>
            <input
              type="number"
              name="performanceRating"
              value={ratingData.performanceRating}
              onChange={handleInputChange(setRatingData)}
              min="1"
              max="10"
              placeholder="Enter rating"
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Comments</label>
            <textarea
              name="comments"
              value={ratingData.comments}
              onChange={handleInputChange(setRatingData)}
              placeholder="Additional comments on performance"
              rows="4"
              style={styles.textarea}
            />
          </div>
          <button 
            style={styles.submitBtn}
            onClick={submitRatingData}
          >
            Submit Rating to Student Portal
          </button>
        </div>
      )}

      {currentModule === 'challenges' && (
        <div style={styles.formContainer}>
          <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Report Challenges</h3>
          <div style={styles.formGroup}>
            <label style={styles.label}>Issue</label>
            <input
              type="text"
              name="issue"
              value={challengeData.issue}
              onChange={handleInputChange(setChallengeData)}
              placeholder="Brief description of the issue"
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              name="description"
              value={challengeData.description}
              onChange={handleInputChange(setChallengeData)}
              placeholder="Detailed description of the challenge"
              rows="4"
              style={styles.textarea}
            />
          </div>
          <button 
            style={styles.submitBtn}
            onClick={submitChallengeData}
          >
            Submit Challenge to Principal Lecturer
          </button>
        </div>
      )}

      {currentModule === 'weekly' && (
        <div style={{...styles.formContainer, fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto'}}>
          <h3 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: 'bold' }}>Content Delivery Monitoring Form</h3>
          <p style={{ textAlign: 'center', marginBottom: '2rem', fontStyle: 'italic', color: '#666' }}>
            This form aims at a result of observation that after any certain lecturer is response in the middle of the semester, the students will claim that they've taught much of the content.
          </p>

          {/* Section 1: TICT */}
          <div style={styles.sectionContainer}>
            <h4 style={styles.sectionHeader}>1. T I C T</h4>
            <div style={{ marginBottom: '1rem' }}>
              <input
                type="text"
                value={weeklyReportData.tict.classNameConfused}
                onChange={handleNestedInputChange('tict', 'classNameConfused')}
                placeholder="Class Name (if confused but #)"
                style={{ ...styles.input, marginBottom: '0.5rem' }}
              />
              <input
                type="text"
                value={weeklyReportData.tict.className}
                onChange={handleNestedInputChange('tict', 'className')}
                placeholder="Class Name"
                style={{ ...styles.input, marginBottom: '0.5rem' }}
              />
              <input
                type="text"
                value={weeklyReportData.tict.universityName}
                onChange={handleNestedInputChange('tict', 'universityName')}
                placeholder="University Name"
                style={styles.input}
              />
            </div>
            
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={{ ...styles.tableHeader, width: '10%' }}></th>
                  <th style={styles.tableHeader}>Student Name</th>
                  <th style={styles.tableHeader}>Student Number</th>
                </tr>
              </thead>
              <tbody>
                {weeklyReportData.tict.students.map((student, index) => (
                  <tr key={index}>
                    <td style={{ ...styles.tableCell, backgroundColor: '#f5f5f5' }}></td>
                    <td style={styles.tableCell}>
                      <input 
                        type="text" 
                        value={student.name}
                        onChange={handleStudentDataChange('tict', index, 'name')}
                        placeholder="Student Name" 
                        style={{ width: '100%', border: 'none', outline: 'none', backgroundColor: 'transparent' }} 
                      />
                    </td>
                    <td style={styles.tableCell}>
                      <input 
                        type="text" 
                        value={student.number}
                        onChange={handleStudentDataChange('tict', index, 'number')}
                        placeholder="Student number" 
                        style={{ width: '100%', border: 'none', outline: 'none', backgroundColor: 'transparent' }} 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 2: CRF-2025 */}
          <div style={styles.sectionContainer}>
            <h4 style={styles.sectionHeader}>2. C R F - 2025</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <input
                  type="text"
                  value={weeklyReportData.crf2025.actualStudents}
                  onChange={handleNestedInputChange('crf2025', 'actualStudents')}
                  placeholder="Actual Number of Students"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.crf2025.status}
                  onChange={handleNestedInputChange('crf2025', 'status')}
                  placeholder="Status:"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.crf2025.gradeOne}
                  onChange={handleNestedInputChange('crf2025', 'gradeOne')}
                  placeholder="Grade One:"
                  style={styles.input}
                />
              </div>
              <div>
                <input
                  type="text"
                  value={weeklyReportData.crf2025.uncoverVoyager}
                  onChange={handleNestedInputChange('crf2025', 'uncoverVoyager')}
                  placeholder="Uncover Voyager:"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.crf2025.student}
                  onChange={handleNestedInputChange('crf2025', 'student')}
                  placeholder="Student:"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.crf2025.studentNumber}
                  onChange={handleNestedInputChange('crf2025', 'studentNumber')}
                  placeholder="Student Number:"
                  style={styles.input}
                />
              </div>
            </div>
          </div>

          {/* Section 3: MMS */}
          <div style={styles.sectionContainer}>
            <h4 style={styles.sectionHeader}>3. M M S</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <input
                  type="text"
                  value={weeklyReportData.mms.actualLectureTime}
                  onChange={handleNestedInputChange('mms', 'actualLectureTime')}
                  placeholder="Actual Lecture Time"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.mms.status}
                  onChange={handleNestedInputChange('mms', 'status')}
                  placeholder="Status:"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.mms.gradeThree}
                  onChange={handleNestedInputChange('mms', 'gradeThree')}
                  placeholder="Grade Three:"
                  style={styles.input}
                />
              </div>
              <div>
                <input
                  type="text"
                  value={weeklyReportData.mms.uncoverVoyager}
                  onChange={handleNestedInputChange('mms', 'uncoverVoyager')}
                  placeholder="Uncover Voyager:"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.mms.student}
                  onChange={handleNestedInputChange('mms', 'student')}
                  placeholder="Student:"
                  style={{ ...styles.input, marginBottom: '0.5rem' }}
                />
                <input
                  type="text"
                  value={weeklyReportData.mms.studentNumber}
                  onChange={handleNestedInputChange('mms', 'studentNumber')}
                  placeholder="Student Number:"
                  style={styles.input}
                />
              </div>
            </div>
          </div>

          {/* Section 4: SENBHY */}
          <div style={styles.sectionContainer}>
            <h4 style={styles.sectionHeader}>4. S E N B H Y</h4>
            <input
              type="text"
              value={weeklyReportData.senbhy.actualCourseLevel}
              onChange={handleNestedInputChange('senbhy', 'actualCourseLevel')}
              placeholder="Actual Course Level on class (Exercise Lecture Topics & Subspices, Yearvals, Proposal Lab Session, Studios, etc)"
              style={{ ...styles.input, marginBottom: '1rem' }}
            />
            
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>A L O P T I R O L   D T A K E T L I N E   A R E N E T I N G O L</p>
              
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <input 
                  type="checkbox" 
                  checked={weeklyReportData.senbhy.topics[0]} 
                  onChange={handleCheckboxChange('senbhy', 0)}
                  style={{ marginRight: '0.5rem' }}
                />
                <label>2 = [ ] (className) the advantage of keeping student size while one for loop</label>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <input 
                  type="checkbox" 
                  checked={weeklyReportData.senbhy.topics[1]} 
                  onChange={handleCheckboxChange('senbhy', 1)}
                  style={{ marginRight: '0.5rem' }}
                />
                <label>4 = [ ] (current or number in control & loop)</label>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <input 
                  type="checkbox" 
                  checked={weeklyReportData.senbhy.topics[2]} 
                  onChange={handleCheckboxChange('senbhy', 2)}
                  style={{ marginRight: '0.5rem' }}
                />
                <label>5 = [ ] (top with a variable scatter) whilst</label>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <input 
                  type="checkbox" 
                  checked={weeklyReportData.senbhy.topics[3]} 
                  onChange={handleCheckboxChange('senbhy', 3)}
                  style={{ marginRight: '0.5rem' }}
                />
                <label>6 = [ ] (actual & top by determining a loop and output)</label>
              </div>
            </div>
          </div>

          <button 
            style={{...styles.submitBtn, width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold', backgroundColor: '#2c3e50'}}
            onClick={submitWeeklyReport}
          >
            Submit Weekly Report to Principal Lecturer
          </button>
        </div>
      )}
    </div>
  );
};

export default Lecturer;
