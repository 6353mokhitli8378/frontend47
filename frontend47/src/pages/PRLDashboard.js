import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from "../contexts/AuthContext";

const PrincipalLecturer = () => {
  const [currentModule, setCurrentModule] = useState('monitoring');
  const [lecturerReports, setLecturerReports] = useState({
    monitoring: [],
    challenges: [],
    weeklyReports: []
  });
  const [reportData, setReportData] = useState([{
    id: 1,
    courseCode: '',
    courseName: '',
    lecturer: '',
    semester: '',
    totalStudents: '',
    averageGrade: '',
    passRate: '',
    attendanceRate: '',
    status: 'In Progress'
  }]);
  const [groupReports, setGroupReports] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    recipient: '',
    subject: '',
    message: '',
    priority: 'normal'
  });

  // State for monitoring data - all empty
  const [monitoringData] = useState({
    courses: [],
    performance: {
      averageGrade: '',
      passRate: '',
      attendance: ''
    }
  });

  // State for courses data - all empty
  const [coursesData] = useState([]);

  const { user } = useAuth();

  useEffect(() => {
    if (user && currentModule.includes('lecturer')) {
      fetchLecturerData();
    }
  }, [user, currentModule]);

  const fetchLecturerData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('https://luct-backend-1-0ph4.onrender.com/api/principal-lecturer/reports', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLecturerReports(response.data);
    } catch (error) {
      console.error('Error fetching lecturer reports:', error);
    }
  };

  const submitAcademicReports = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('https://luct-backend-1-0ph4.onrender.com/api/principal-lecturer/academic-reports', 
        reportData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Academic reports submitted successfully!');
    } catch (error) {
      console.error('Error submitting academic reports:', error);
      alert('Failed to submit academic reports');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackData(prev => ({ ...prev, [name]: value }));
  };

  const handleReportInputChange = (index, field, value) => {
    const updatedData = [...reportData];
    updatedData[index][field] = value;
    setReportData(updatedData);
  };

  const addNewRow = () => {
    setReportData(prev => [...prev, {
      id: prev.length + 1,
      courseCode: '',
      courseName: '',
      lecturer: '',
      semester: '',
      totalStudents: '',
      averageGrade: '',
      passRate: '',
      attendanceRate: '',
      status: 'In Progress'
    }]);
  };

  const submitFeedback = () => {
    if (!feedbackData.recipient || !feedbackData.subject || !feedbackData.message) {
      alert('Please fill in all required fields!');
      return;
    }
    alert(`Feedback sent to ${feedbackData.recipient}!\n\nSubject: ${feedbackData.subject}\nPriority: ${feedbackData.priority}\n\nMessage: ${feedbackData.message}`);
    setFeedbackData({ recipient: '', subject: '', message: '', priority: 'normal' });
  };

  const submitToGroupReports = () => {
    // Filter out empty reports
    const validReports = reportData.filter(report => 
      report.courseCode && report.courseName && report.lecturer
    );

    if (validReports.length === 0) {
      alert('Please add at least one valid report before submitting!');
      return;
    }

    // Add timestamp and move to group reports
    const reportsWithTimestamp = validReports.map(report => ({
      ...report,
      submittedAt: new Date().toLocaleString(),
      id: Date.now() + Math.random() // Unique ID
    }));

    setGroupReports(prev => [...prev, ...reportsWithTimestamp]);
    setReportData([{
      id: 1,
      courseCode: '',
      courseName: '',
      lecturer: '',
      semester: '',
      totalStudents: '',
      averageGrade: '',
      passRate: '',
      attendanceRate: '',
      status: 'In Progress'
    }]);
    
    alert(`${validReports.length} report(s) submitted to Group Reports!`);
  };

  const submitGroupReportsToProgramLeader = async () => {
    if (groupReports.length === 0) {
      alert('No reports to submit! Please add reports first.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post('https://luct-backend-1-0ph4.onrender.com/api/principal-lecturer/submit-group-reports', 
        { reports: groupReports },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setIsSubmitted(true);
      alert(`All ${groupReports.length} reports have been submitted to the Program Leader successfully!`);
    } catch (error) {
      console.error('Error submitting group reports:', error);
      alert('Failed to submit group reports');
    }
  };

  const exportToExcel = () => {
    // Create CSV content
    const headers = ['Course Code', 'Course Name', 'Lecturer', 'Semester', 'Total Students', 'Average Grade', 'Pass Rate', 'Attendance Rate', 'Status'];
    const csvContent = [
      headers.join(','),
      ...reportData.map(row => [
        row.courseCode,
        row.courseName,
        row.lecturer,
        row.semester,
        row.totalStudents,
        row.averageGrade,
        row.passRate,
        row.attendanceRate,
        row.status
      ].join(','))
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'academic_reports.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    alert('Report exported to Excel (CSV) successfully!');
  };

  // Calculate summary statistics based on entered data
  const validReports = reportData.filter(row => 
    row.totalStudents && row.averageGrade && row.passRate && row.attendanceRate
  );
  
  const totalCourses = validReports.length;
  const completedCourses = validReports.filter(course => course.status === 'Completed').length;
  const averagePassRate = validReports.length > 0 
    ? validReports.reduce((sum, course) => sum + parseFloat(course.passRate || 0), 0) / validReports.length 
    : 0;
  const totalStudents = validReports.reduce((sum, course) => sum + parseInt(course.totalStudents || 0), 0);

  // Internal styling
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
      marginBottom: '2rem',
      fontSize: '2.5rem',
      fontWeight: '600'
    },
    moduleButtons: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '2rem',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    moduleBtn: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      fontWeight: '500'
    },
    activeModuleBtn: {
      backgroundColor: '#e74c3c',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
    },
    reportsContainer: {
      backgroundColor: 'white',
      borderRadius: '10px',
      padding: '2rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    },
    reportsHeader: {
      color: '#2c3e50',
      marginBottom: '1.5rem',
      fontSize: '1.8rem',
      borderBottom: '3px solid #3498db',
      paddingBottom: '0.5rem'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    },
    tableHeader: {
      backgroundColor: '#34495e',
      color: 'white',
      padding: '1rem',
      textAlign: 'left',
      fontWeight: '600',
      fontSize: '0.9rem',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    tableCell: {
      padding: '0.5rem',
      borderBottom: '1px solid #ecf0f1',
      textAlign: 'left',
      fontSize: '0.9rem'
    },
    tableInput: {
      width: '100%',
      padding: '0.5rem',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '0.9rem',
      boxSizing: 'border-box'
    },
    tableRow: {
      transition: 'background-color 0.3s ease'
    },
    statusBadge: {
      padding: '0.3rem 0.8rem',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '600',
      textTransform: 'uppercase'
    },
    statusCompleted: {
      backgroundColor: '#d4edda',
      color: '#155724'
    },
    statusInProgress: {
      backgroundColor: '#fff3cd',
      color: '#856404'
    },
    statusActive: {
      backgroundColor: '#d1ecf1',
      color: '#0c5460'
    },
    summaryCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
      marginBottom: '2rem'
    },
    summaryCard: {
      backgroundColor: 'white',
      padding: '1.5rem',
      borderRadius: '8px',
      textAlign: 'center',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      borderLeft: '4px solid #3498db'
    },
    summaryValue: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#2c3e50',
      marginBottom: '0.5rem'
    },
    summaryLabel: {
      fontSize: '0.9rem',
      color: '#7f8c8d',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    filterSection: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '1.5rem',
      alignItems: 'center',
      flexWrap: 'wrap'
    },
    exportButton: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#27ae60',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '0.9rem',
      marginLeft: 'auto',
      transition: 'background-color 0.3s ease'
    },
    exportButtonHover: {
      backgroundColor: '#219652'
    },
    addRowButton: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '0.9rem',
      marginBottom: '1rem',
      transition: 'background-color 0.3s ease'
    },
    addRowButtonHover: {
      backgroundColor: '#2980b9'
    },
    reportForm: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    },
    submitBtn: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#e74c3c',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600',
      transition: 'background-color 0.3s ease',
      marginRight: '1rem'
    },
    submitGroupBtn: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#27ae60',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600',
      transition: 'background-color 0.3s ease'
    },
    card: {
      backgroundColor: 'white',
      padding: '1.5rem',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      marginBottom: '1rem'
    },
    submittedReport: {
      backgroundColor: '#f8f9fa',
      borderLeft: '4px solid #27ae60',
      padding: '1rem',
      marginBottom: '1rem',
      borderRadius: '4px'
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem',
      color: '#7f8c8d',
      fontSize: '1.1rem'
    },
    formGroup: {
      marginBottom: '1rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: '600',
      color: '#2c3e50'
    },
    input: {
      width: '100%',
      padding: '0.75rem',
      border: '1px solid #ddd',
      borderRadius: '5px',
      fontSize: '1rem',
      boxSizing: 'border-box'
    }
  };

  // Render Monitoring Module
  const renderMonitoringModule = () => (
    <div style={styles.reportsContainer}>
      <h3 style={styles.reportsHeader}>Course Monitoring Dashboard</h3>
      
      {/* Performance Summary */}
      <div style={styles.summaryCards}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>
            {monitoringData.performance.averageGrade || '0'}%
          </div>
          <div style={styles.summaryLabel}>Average Grade</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>
            {monitoringData.performance.passRate || '0'}%
          </div>
          <div style={styles.summaryLabel}>Pass Rate</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>
            {monitoringData.performance.attendance || '0'}%
          </div>
          <div style={styles.summaryLabel}>Attendance</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>
            {monitoringData.courses.length || '0'}
          </div>
          <div style={styles.summaryLabel}>Active Courses</div>
        </div>
      </div>

      {/* Course Status */}
      <div style={styles.card}>
        <h4 style={{color: '#2c3e50', marginBottom: '1rem'}}>Course Status Overview</h4>
        {monitoringData.courses.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No course data available. Add courses to monitor their status.</p>
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>Course Name</th>
                <th style={styles.tableHeader}>Lecturer</th>
                <th style={styles.tableHeader}>Students</th>
                <th style={styles.tableHeader}>Status</th>
              </tr>
            </thead>
            <tbody>
              {monitoringData.courses.map((course) => (
                <tr key={course.id}>
                  <td style={styles.tableCell}>{course.name}</td>
                  <td style={styles.tableCell}>{course.lecturer}</td>
                  <td style={styles.tableCell}>{course.students}</td>
                  <td style={styles.tableCell}>
                    <span style={{
                      ...styles.statusBadge,
                      ...(course.status === 'Active' ? styles.statusActive : styles.statusCompleted)
                    }}>
                      {course.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );

  // Render Reports Module
  const renderReportsModule = () => (
    <div style={styles.reportsContainer}>
      <h3 style={styles.reportsHeader}>Academic Performance Reports</h3>
      
      {/* Summary Cards */}
      <div style={styles.summaryCards}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>{totalCourses}</div>
          <div style={styles.summaryLabel}>Total Courses</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>{completedCourses}</div>
          <div style={styles.summaryLabel}>Completed</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>{averagePassRate.toFixed(1)}%</div>
          <div style={styles.summaryLabel}>Avg Pass Rate</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>{totalStudents}</div>
          <div style={styles.summaryLabel}>Total Students</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={styles.filterSection}>
        <button 
          style={styles.addRowButton}
          onClick={addNewRow}
          onMouseOver={(e) => e.target.style.backgroundColor = styles.addRowButtonHover.backgroundColor}
          onMouseOut={(e) => e.target.style.backgroundColor = styles.addRowButton.backgroundColor}
        >
          + Add New Course
        </button>
        
        <button 
          style={styles.submitGroupBtn}
          onClick={submitToGroupReports}
          onMouseOver={(e) => e.target.style.backgroundColor = '#219652'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#27ae60'}
        >
          Submit to Group Reports
        </button>

        <button 
          style={styles.exportButton}
          onClick={exportToExcel}
          onMouseOver={(e) => e.target.style.backgroundColor = styles.exportButtonHover.backgroundColor}
          onMouseOut={(e) => e.target.style.backgroundColor = styles.exportButton.backgroundColor}
        >
          Export to Excel
        </button>
      </div>

      {/* Reports Table with Input Fields */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.tableHeader}>Course Code</th>
            <th style={styles.tableHeader}>Course Name</th>
            <th style={styles.tableHeader}>Lecturer</th>
            <th style={styles.tableHeader}>Semester</th>
            <th style={styles.tableHeader}>Students</th>
            <th style={styles.tableHeader}>Avg Grade</th>
            <th style={styles.tableHeader}>Pass Rate</th>
            <th style={styles.tableHeader}>Attendance</th>
            <th style={styles.tableHeader}>Status</th>
          </tr>
        </thead>
        <tbody>
          {reportData.map((report, index) => (
            <tr 
              key={report.id}
              style={styles.tableRow}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
            >
              <td style={styles.tableCell}>
                <input
                  type="text"
                  value={report.courseCode}
                  onChange={(e) => handleReportInputChange(index, 'courseCode', e.target.value)}
                  placeholder="Enter course code"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <input
                  type="text"
                  value={report.courseName}
                  onChange={(e) => handleReportInputChange(index, 'courseName', e.target.value)}
                  placeholder="Enter course name"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <input
                  type="text"
                  value={report.lecturer}
                  onChange={(e) => handleReportInputChange(index, 'lecturer', e.target.value)}
                  placeholder="Enter lecturer name"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <input
                  type="text"
                  value={report.semester}
                  onChange={(e) => handleReportInputChange(index, 'semester', e.target.value)}
                  placeholder="Enter semester"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <input
                  type="number"
                  value={report.totalStudents}
                  onChange={(e) => handleReportInputChange(index, 'totalStudents', e.target.value)}
                  placeholder="Enter total students"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <input
                  type="number"
                  value={report.averageGrade}
                  onChange={(e) => handleReportInputChange(index, 'averageGrade', e.target.value)}
                  placeholder="Enter average grade"
                  step="0.1"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <input
                  type="number"
                  value={report.passRate}
                  onChange={(e) => handleReportInputChange(index, 'passRate', e.target.value)}
                  placeholder="Enter pass rate"
                  step="0.1"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <input
                  type="number"
                  value={report.attendanceRate}
                  onChange={(e) => handleReportInputChange(index, 'attendanceRate', e.target.value)}
                  placeholder="Enter attendance rate"
                  step="0.1"
                  style={styles.tableInput}
                />
              </td>
              <td style={styles.tableCell}>
                <select
                  value={report.status}
                  onChange={(e) => handleReportInputChange(index, 'status', e.target.value)}
                  style={styles.tableInput}
                >
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // Render Group Reports Module
  const renderGroupReportsModule = () => (
    <div style={styles.reportsContainer}>
      <h3 style={styles.reportsHeader}>Group Reports</h3>
      
      {isSubmitted ? (
        <div style={{textAlign: 'center', padding: '3rem', color: '#27ae60'}}>
          <h4>✓ Reports Successfully Submitted to Program Leader!</h4>
          <p>All {groupReports.length} reports have been transferred to the Program Leader for review.</p>
        </div>
      ) : (
        <>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
            <p>Total Reports: {groupReports.length}</p>
            <button 
              style={styles.submitGroupBtn}
              onClick={submitGroupReportsToProgramLeader}
              disabled={groupReports.length === 0}
              onMouseOver={(e) => !e.target.disabled && (e.target.style.backgroundColor = '#219652')}
              onMouseOut={(e) => !e.target.disabled && (e.target.style.backgroundColor = '#27ae60')}
            >
              Submit All to Program Leader
            </button>
          </div>

          {groupReports.length === 0 ? (
            <div style={styles.emptyState}>
              <p>No reports submitted yet. Go to the Reports module to create and submit reports.</p>
            </div>
          ) : (
            groupReports.map((report) => (
              <div key={report.id} style={styles.submittedReport}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem'}}>
                  <div>
                    <h4 style={{margin: '0 0 0.5rem 0', color: '#2c3e50'}}>
                      {report.courseCode} - {report.courseName}
                    </h4>
                    <p style={{margin: '0', color: '#666', fontSize: '0.9rem'}}>
                      <strong>Lecturer:</strong> {report.lecturer} | 
                      <strong> Semester:</strong> {report.semester} | 
                      <strong> Submitted:</strong> {report.submittedAt}
                    </p>
                  </div>
                  <span style={{
                    ...styles.statusBadge,
                    ...(report.status === 'Completed' ? styles.statusCompleted : styles.statusInProgress)
                  }}>
                    {report.status}
                  </span>
                </div>
                
                {report.totalStudents && (
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem'}}>
                    <div><strong>Students:</strong> {report.totalStudents}</div>
                    <div><strong>Avg Grade:</strong> {report.averageGrade}%</div>
                    <div><strong>Pass Rate:</strong> {report.passRate}%</div>
                    <div><strong>Attendance:</strong> {report.attendanceRate}%</div>
                  </div>
                )}
              </div>
            ))
          )}
        </>
      )}
    </div>
  );

  // Render Courses Module
  const renderCoursesModule = () => (
    <div style={styles.reportsContainer}>
      <h3 style={styles.reportsHeader}>Course Management</h3>
      
      <div style={styles.summaryCards}>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>{coursesData.length}</div>
          <div style={styles.summaryLabel}>Total Courses</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>0</div>
          <div style={styles.summaryLabel}>Active Semesters</div>
        </div>
        <div style={styles.summaryCard}>
          <div style={styles.summaryValue}>0</div>
          <div style={styles.summaryLabel}>Total Credits</div>
        </div>
      </div>

      <div style={styles.card}>
        <h4 style={{color: '#2c3e50', marginBottom: '1rem'}}>Course Catalog</h4>
        {coursesData.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No courses available. Add courses to manage them here.</p>
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>Course Code</th>
                <th style={styles.tableHeader}>Course Name</th>
                <th style={styles.tableHeader}>Credits</th>
                <th style={styles.tableHeader}>Semester</th>
                <th style={styles.tableHeader}>Status</th>
              </tr>
            </thead>
            <tbody>
              {coursesData.map((course) => (
                <tr key={course.id}>
                  <td style={styles.tableCell}>{course.code}</td>
                  <td style={styles.tableCell}>{course.name}</td>
                  <td style={styles.tableCell}>{course.credits}</td>
                  <td style={styles.tableCell}>{course.semester}</td>
                  <td style={styles.tableCell}>
                    <span style={{
                      ...styles.statusBadge,
                      ...styles.statusActive
                    }}>
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );

  // Render Lecturer Reports Module
  const renderLecturerReportsModule = () => (
    <div style={styles.reportsContainer}>
      <h3 style={styles.reportsHeader}>Lecturer Reports</h3>
      
      {currentModule === 'lecturerMonitoring' && (
        <div>
          <h4>Monitoring Reports from Lecturers</h4>
          {lecturerReports.monitoring.map((report, index) => (
            <div key={index} style={styles.card}>
              <h4>From: {report.lecturerName}</h4>
              <p><strong>Behavior:</strong> {report.studentBehavior}</p>
              <p><strong>Attendance Notes:</strong> {report.attendanceNotes}</p>
            </div>
          ))}
        </div>
      )}

      {currentModule === 'lecturerChallenges' && (
        <div>
          <h4>Challenges from Lecturers & Students</h4>
          {lecturerReports.challenges.map((challenge, index) => (
            <div key={index} style={styles.card}>
              <h4>From: {challenge.reporterName} ({challenge.reporterType})</h4>
              <p><strong>Issue:</strong> {challenge.issue}</p>
              <p><strong>Description:</strong> {challenge.description}</p>
            </div>
          ))}
        </div>
      )}

      {currentModule === 'lecturerWeekly' && (
        <div>
          <h4>Weekly Reports from Lecturers</h4>
          {lecturerReports.weeklyReports.map((report, index) => (
            <div key={index} style={styles.card}>
              <h4>From: {report.lecturerName}</h4>
              <p><strong>Week:</strong> {report.week}</p>
              <p><strong>Summary:</strong> {report.summary}</p>
              <p><strong>Challenges:</strong> {report.challenges}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Principal Lecturer Portal - Welcome, {user?.name}</h2>
      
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
            ...(currentModule === 'reports' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('reports')}
        >
          Reports
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'feedback' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('feedback')}
        >
          Feedback
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'groupReports' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('groupReports')}
        >
          Group Reports
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'courses' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('courses')}
        >
          Courses
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'lecturerMonitoring' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('lecturerMonitoring')}
        >
          Lecturer Monitoring
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'lecturerChallenges' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('lecturerChallenges')}
        >
          Lecturer Challenges
        </button>
        <button 
          style={{
            ...styles.moduleBtn,
            ...(currentModule === 'lecturerWeekly' ? styles.activeModuleBtn : {})
          }}
          onClick={() => setCurrentModule('lecturerWeekly')}
        >
          Lecturer Weekly
        </button>
      </div>

      {currentModule === 'monitoring' && renderMonitoringModule()}
      {currentModule === 'reports' && renderReportsModule()}
      {currentModule === 'feedback' && (
        <div style={styles.reportForm}>
          <h3 style={styles.reportsHeader}>Send Feedback</h3>
          <div style={styles.formGroup}>
            <label style={styles.label}>Send to</label>
            <select
              name="recipient"
              value={feedbackData.recipient}
              onChange={handleInputChange}
              style={styles.input}
            >
              <option value="">Select recipient</option>
              <option value="programLeader">Program Leader</option>
              <option value="departmentHead">Department Head</option>
              <option value="qualityAssurance">Quality Assurance</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Subject</label>
            <input
              type="text"
              name="subject"
              value={feedbackData.subject}
              onChange={handleInputChange}
              placeholder="Enter feedback subject"
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Priority</label>
            <select
              name="priority"
              value={feedbackData.priority}
              onChange={handleInputChange}
              style={styles.input}
            >
              <option value="low">Low Priority</option>
              <option value="normal">Normal Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Message</label>
            <textarea
              name="message"
              value={feedbackData.message}
              onChange={handleInputChange}
              placeholder="Enter your feedback message"
              rows="4"
              style={styles.input}
            />
          </div>
          <button 
            style={styles.submitBtn}
            onClick={submitFeedback}
            onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}
          >
            Send Feedback
          </button>
        </div>
      )}
      {currentModule === 'groupReports' && renderGroupReportsModule()}
      {currentModule === 'courses' && renderCoursesModule()}
      {(currentModule === 'lecturerMonitoring' || currentModule === 'lecturerChallenges' || currentModule === 'lecturerWeekly') && renderLecturerReportsModule()}
    </div>
  );
};

export default PrincipalLecturer;
