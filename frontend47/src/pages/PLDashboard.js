"use client"

import { useState, useEffect } from "react"

const ProgramLeader = ({ userData, onLogout }) => {
  const [currentModule, setCurrentModule] = useState("assignCourses")
  const [courseData, setCourseData] = useState({
    courseName: "",
    courseCode: "",
    assignedLecturer: "",
    selectedProgram: "",
    selectedYear: "",
  })

  // State to track submitted timetables
  const [submittedTimetables, setSubmittedTimetables] = useState({})
  const [pendingTimetables, setPendingTimetables] = useState({})

  // State for Compiled Reports
  const [compiledReports, setCompiledReports] = useState([])
  const [filterStatus, setFilterStatus] = useState("all")

  // State for Feedback
  const [feedback, setFeedback] = useState({
    to: "",
    subject: "",
    message: "",
    priority: "normal",
  })

  const API_BASE_URL = "https://luct-backend-1-0ph4.onrender.com/api"

  // Group programs by category
  const programCategories = {
    "Degree Programs": ["BSCIT", "BSCSM", "BSCBIT"],
    "Diploma Programs": ["DIT", "DBIT", "DMSE"],
    "Certificate Programs": ["CBIT"]
  }

  // FICT Programs Data - Updated with BSCITY3S1 and BSCITY4S1 and BSCBIT years
  const [fictPrograms, setFictPrograms] = useState({
    DMSE: {
      name: "Digital Media Software Engineering",
      category: "Diploma Programs",
      years: {
        DMSEY1S1: {
          name: "Year 1 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "ROOM7", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "HAL9", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "ROOM1", lecturer: "" },
            { day: "Wednesday", time: "12:30 - 14:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "ROOM15", lecturer: "" },
            { day: "Thursday", time: "12:30 - 14:30", subject: "", location: "NETLAB", lecturer: "" },
            { day: "Friday", time: "No classes", subject: "-", location: "-", lecturer: "" },
          ],
        },
        DMSEY2S1: {
          name: "Year 2 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "HALL6", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "ROOM1", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "MAC LAB", lecturer: "" },
            { day: "Thursday", time: "12:30 - 14:30", subject: "", location: "MM2", lecturer: "" },
            { day: "Thursday", time: "14:30 - 16:30", subject: "", location: "MM1", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "NET LAB", lecturer: "" },
          ],
        },
        DMSEY3S1: {
          name: "Year 3 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM2", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "HALL7", lecturer: "" },
            { day: "Tuesday", time: "14:30 - 16:30", subject: "", location: "NET LAB", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Wednesday", time: "12:30 - 14:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Thursday", time: "No classes", subject: "-", location: "-", lecturer: "" },
            { day: "Friday", time: "No classes", subject: "-", location: "-", lecturer: "" },
          ],
        },
      },
    },
    DIT: {
      name: "Diploma in Information Technology",
      category: "Diploma Programs",
      years: {
        DITY1S1: {
          name: "Year 1 Semester 1",
          timetable: [
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "ROOM4", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "HALL9", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Thursday", time: "08:30 - 10:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Friday", time: "12:30 - 14:30", subject: "", location: "NET LAB", lecturer: "" },
            { day: "Friday", time: "No classes", subject: "-", location: "-", lecturer: "" },
          ],
        },
        DITY2S1: {
          name: "Year 2 Semester 1",
          timetable: [
            { day: "Monday", time: "12:30 - 14:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "NET LAB", lecturer: "" },
            { day: "Thursday", time: "No classes", subject: "-", location: "-", lecturer: "" },
            { day: "Friday", time: "No classes", subject: "-", location: "-", lecturer: "" },
          ],
        },
        DITY3S1: {
          name: "Year 3 Semester 1",
          timetable: [
            { day: "Monday", time: "No classes", subject: "-", location: "-", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Wednesday", time: "12:30 - 14:30", subject: "", location: "ROOM4", lecturer: "" },
            { day: "Thursday", time: "12:30 - 14:30", subject: "", location: "WORKSHOP", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "ROOM1", lecturer: "" },
            { day: "Friday", time: "14:30 - 16:30", subject: "", location: "NET LAB", lecturer: "" },
          ],
        },
      },
    },
    DBIT: {
      name: "Diploma in Business Information Technology",
      category: "Diploma Programs",
      years: {
        DBITY1S1: {
          name: "Year 1 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MMS", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Monday", time: "12:30 - 14:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "MM1", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Hall 9", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Thursday", time: "12:30 - 14:30", subject: "", location: "Room 5", lecturer: "" },
            { day: "Friday", time: "12:30 - 14:30", subject: "", location: "MM6", lecturer: "" },
          ],
        },
        DBITY2S1A: {
          name: "Year 2 Semester 1 (A)",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Tuesday", time: "14:30 - 16:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Thursday", time: "14:30 - 16:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "Room 5", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "Hall 2", lecturer: "" },
          ],
        },
        DBITY2S1B: {
          name: "Year 2 Semester 1 (B)",
          timetable: [
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Tuesday", time: "14:30 - 16:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Thursday", time: "14:30 - 16:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "Room 5", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "Hall 2", lecturer: "" },
          ],
        },
        DBITY3S1: {
          name: "Year 3 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "Room 2", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "Hall 3", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "Room 4", lecturer: "" },
            { day: "Thursday", time: "08:30 - 10:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Thursday", time: "12:30 - 14:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "MM2", lecturer: "" },
          ],
        },
      },
    },
    CBIT: {
      name: "Certificate in Business Information Technology",
      category: "Certificate Programs",
      years: {
        CBITY1S1: {
          name: "Year 1 Semester 1 (A)",
          timetable: [
            { day: "Monday", time: "12:30 - 14:30", subject: "", location: "Serutia", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "Serutia", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Tuesday", time: "14:30 - 16:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "MM1", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "Room 5", lecturer: "" },
          ],
        },
      },
    },
    BSCSM: {
      name: "BSc in Social Media",
      category: "Degree Programs",
      years: {
        BSCSMY1S1: {
          name: "Year 1 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM1", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "Photo Mojapela Lab", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "Photo Lab", lecturer: "" },
            { day: "Tuesday", time: "14:30 - 16:30", subject: "", location: "Room 13", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
          ],
        },
        BSCSMY1S2: {
          name: "Year 1 Semester 2 (A)",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM1", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "Photo Mojapela Lab", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "Photo Lab", lecturer: "" },
            { day: "Tuesday", time: "14:30 - 16:30", subject: "", location: "Room 13", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
          ],
        },
        BSCSMY1S2B: {
          name: "Year 1 Semester 2 (B)",
          timetable: [
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MMI", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "Photo Mojapela Lab", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "Photo Lab", lecturer: "" },
            { day: "Tuesday", time: "14:30 - 16:30", subject: "", location: "Room 13", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "14:30 - 16:30", subject: "", location: "MMS", lecturer: "" },
          ],
        },
        BSCSMY2S1: {
          name: "Year 2 Semester 1 (A)",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "MM9", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Wednesday", time: "12:30 - 14:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Thursday", time: "08:30 - 10:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "No classes", subject: "-", location: "-", lecturer: "" },
          ],
        },
        BSCSMY2S1B: {
          name: "Year 2 Semester 1 (B)",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "MM9", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Wednesday", time: "12:30 - 14:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Thursday", time: "08:30 - 10:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Thursday", time: "14:30 - 16:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "No classes", subject: "-", location: "-", lecturer: "" },
          ],
        },
        BSCSMY3S1: {
          name: "Year 3 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Monday", time: "12:30 - 14:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Thursday", time: "14:30 - 16:30", subject: "", location: "Hall 3", lecturer: "" },
            { day: "Friday", time: "No classes", subject: "-", location: "-", lecturer: "" },
          ],
        },
        BSCSMY4S1: {
          name: "Year 4 Semester 1",
          timetable: [
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Monday", time: "12:30 - 14:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Wednesday", time: "10:30 - 12:30", subject: "", location: "Room 6", lecturer: "" },
            { day: "Thursday", time: "12:30 - 14:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "MM7", lecturer: "" },
          ],
        },
      },
    },
    BSCIT: {
      name: "BSc in Information Technology",
      category: "Degree Programs",
      years: {
        BSCITY1S1: {
          name: "Year 1 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Hall 9", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Room 2", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "MM4", lecturer: "" },
          ],
        },
        BSCITY2S1: {
          name: "Year 2 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Hall 7", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "MM2", lecturer: "" },
            { day: "Wednesday", time: "12:30 - 14:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Thursday", time: "08:30 - 10:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "MM3", lecturer: "" },
          ],
        },
        BSCITY3S1: {
          name: "Year 3 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "Room 6", lecturer: "" },
            { day: "Friday", time: "14:30 - 16:30", subject: "", location: "Room 1", lecturer: "" },
          ],
        },
        BSCITY4S1: {
          name: "Year 4 Semester 1",
          timetable: [
            { day: "Monday", time: "12:30 - 14:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Monday", time: "14:30 - 16:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "MMS", lecturer: "" },
            { day: "Tuesday", time: "12:30 - 14:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "Workshop", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Thursday", time: "14:30 - 16:30", subject: "", location: "Hall 3", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "Room 1", lecturer: "" },
          ],
        },
      },
    },
    BSCBIT: {
      name: "BSc in Business Information Technology",
      category: "Degree Programs",
      years: {
        BSCBITY1S1: {
          name: "Year 1 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM4", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM3", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Hall 9", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Wednesday", time: "08:30 - 10:30", subject: "", location: "MM5", lecturer: "" },
            { day: "Wednesday", time: "14:30 - 16:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Room 2", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "MM4", lecturer: "" },
          ],
        },
        BSCBITY2S1: {
          name: "Year 2 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Tuesday", time: "08:30 - 10:30", subject: "", location: "Hall 7", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "MM2", lecturer: "" },
            { day: "Wednesday", time: "12:30 - 14:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Thursday", time: "08:30 - 10:30", subject: "", location: "Net Lab", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "MM6", lecturer: "" },
            { day: "Friday", time: "10:30 - 12:30", subject: "", location: "MM3", lecturer: "" },
          ],
        },
        BSCBITY3S1: {
          name: "Year 3 Semester 1",
          timetable: [
            { day: "Monday", time: "08:30 - 10:30", subject: "", location: "Room 1", lecturer: "" },
            { day: "Monday", time: "10:30 - 12:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Tuesday", time: "10:30 - 12:30", subject: "", location: "MM7", lecturer: "" },
            { day: "Thursday", time: "10:30 - 12:30", subject: "", location: "Hall 6", lecturer: "" },
            { day: "Friday", time: "08:30 - 10:30", subject: "", location: "Room 6", lecturer: "" },
            { day: "Friday", time: "14:30 - 16:30", subject: "", location: "Room 1", lecturer: "" },
          ],
        },
      },
    },
  })

  // Get all available years for the selected program
  const getAvailableYears = () => {
    if (!courseData.selectedProgram) return []
    return Object.keys(fictPrograms[courseData.selectedProgram]?.years || {})
  }

  const allLecturers = [
    "Dr. Smith", "Prof. Johnson", "Dr. Brown", "Prof. Davis", "Dr. Wilson",
    "Prof. Taylor", "Dr. Anderson", "Prof. Martinez", "Dr. Thomas", "Prof. Garcia",
    "Makhaola", "Mokete", "Talasi", "Mofolo", "Molise", "Masla", "Sekopo", "Moloko",
    "Libere", "Mathe", "Mpotla", "Molapo", "Khasu", "Takalimane", "Moorosi",
    "Thokoana", "Seruta", "Rantal", "Masell", "Talasi", "Mafeso", "Makheka",
    "Borotho", "Makhaola", "Ebisch", "Maama", "Mokete", "Tiall", "Mofolo",
    "Molise", "Masla", "Serutia", "Matjele", "Matjeeo", "Maekane", "Molaoa", "Elbisch",
  ]

  const allModules = [
    "Introduction to Programming", "Fundamental of Design", "Business Communication", 
    "Algebra", "Introduction to Computer Applications", "Creative and Innovation Studies",
    "Object Oriented Programming (Java 1)", "Multimedia Technology", "Data Communication and Networking",
    "Human and Computer Interaction", "Audio and Video Production Technology", "Web Design",
    "Business Innovation and Entrepreneurship", "Information Technology for Development",
    "Interactive Multimedia", "Data Models and Algorithms", "Web Design 2", "Character Animation",
    "Probability & Statistics", "Discrete Mathematics", "System Security", "Software Project Management",
    "Management Practices", "Formal Methods", "Data Structures & Algorithms Analysis",
    "Advanced Database Systems", "E-Commerce Technologies", "IT Project Management",
    "Business Analytics", "Enterprise Systems", "Strategic IT Management", "Research Methods",
    "Cloud Computing", "IT Ethics and Law", "Business Process Modeling", "Computer Graphics",
    "Calculus II", "Web Application Development", "Introduction to Computer Architecture",
    "Artificial Intelligence", "Computer Support", "Information Systems Security",
    "Business Mathematics II", "Principles of Networking", "Fundamentals of Software Engineering",
    "Technical Computer Support", "Business Intelligence", "Basic Entrepreneurship",
    "Digital Marketing", "Financial Accounting", "Introduction to Business Management",
    "Principles of Web Design", "Introduction to Computer Skills", "Creative Studies",
    "Software Design", "Operating Systems", "Concept of Organization",
  ]

  // Report types for compiled reports
  const reportTypes = [
    "Course Performance Issues", "Resource Requirements", "Lecturer Performance",
    "Student Attendance Issues", "Curriculum Problems", "Assessment Issues",
    "Facility Problems", "Other",
  ]

  // Principal lecturers for feedback
  const principalLecturers = [
    "Dr. Smith - Head of Department", "Prof. Johnson - Academic Dean",
    "Dr. Brown - Quality Assurance", "Prof. Davis - Program Coordinator",
    "Makhaola - FICT Director",
  ]

  // Sample compiled reports data
  const sampleCompiledReports = [
    {
      id: 1, program: "BSCIT", course: "Object Oriented Programming (Java 1)",
      reportType: "Course Performance Issues", status: "pending", urgency: "high",
      description: "Students are struggling with inheritance concepts. Need additional tutorial sessions.",
      submittedBy: "Dr. Smith", date: "2024-01-15",
    },
    {
      id: 2, program: "DMSE", course: "Multimedia Technology",
      reportType: "Resource Requirements", status: "resolved", urgency: "medium",
      description: "Software licenses for Adobe Creative Suite need renewal.",
      submittedBy: "Prof. Johnson", date: "2024-01-14",
    },
  ]

  // Styles
  const styles = {
    container: { fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto", padding: "20px", backgroundColor: "#f5f5f5", minHeight: "100vh" },
    headerBar: { display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "white", padding: "15px 20px", borderRadius: "8px", marginBottom: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" },
    moduleButtons: { display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" },
    button: { padding: "12px 24px", border: "none", borderRadius: "5px", backgroundColor: "#007bff", color: "white", cursor: "pointer", fontSize: "16px", transition: "background-color 0.3s" },
    buttonHover: { backgroundColor: "#0056b3" },
    activeButton: { backgroundColor: "#0056b3", transform: "translateY(-2px)", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" },
    submitButton: { padding: "10px 20px", border: "none", borderRadius: "5px", backgroundColor: "#28a745", color: "white", cursor: "pointer", fontSize: "14px", marginTop: "10px", transition: "background-color 0.3s" },
    submittedButton: { backgroundColor: "#6c757d", cursor: "not-allowed" },
    formGroup: { marginBottom: "20px" },
    label: { display: "block", marginBottom: "5px", fontWeight: "bold", color: "#333" },
    input: { width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: "4px", fontSize: "16px", boxSizing: "border-box" },
    textarea: { width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: "4px", fontSize: "16px", boxSizing: "border-box", minHeight: "120px", resize: "vertical", fontFamily: "Arial, sans-serif" },
    select: { width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: "4px", fontSize: "16px", boxSizing: "border-box", backgroundColor: "white" },
    programSelection: { backgroundColor: "white", padding: "20px", borderRadius: "8px", marginBottom: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" },
    timetableContainer: { backgroundColor: "white", padding: "20px", borderRadius: "8px", marginTop: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" },
    categoryHeader: { backgroundColor: "#495057", color: "white", padding: "15px 20px", margin: "20px 0 15px 0", borderRadius: "8px", fontSize: "18px", fontWeight: "bold" },
    programHeader: { backgroundColor: "#007bff", color: "white", padding: "12px 20px", margin: "15px 0 10px 0", borderRadius: "6px", fontSize: "16px", fontWeight: "bold" },
    table: { width: "100%", borderCollapse: "collapse", backgroundColor: "white", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" },
    tableHeader: { backgroundColor: "#343a40", color: "white", padding: "15px", textAlign: "left" },
    tableCell: { padding: "12px 15px", borderBottom: "1px solid #ddd" },
    emptySlot: { backgroundColor: "#f8f9fa", color: "#6c757d", fontStyle: "italic" },
    monitoringContainer: { backgroundColor: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" },
    statusIndicator: { display: "inline-block", padding: "5px 10px", borderRadius: "15px", fontSize: "12px", fontWeight: "bold", marginLeft: "10px" },
    pendingStatus: { backgroundColor: "#fff3cd", color: "#856404" },
    submittedStatus: { backgroundColor: "#d4edda", color: "#155724" },
    formContainer: { backgroundColor: "white", padding: "30px", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", marginBottom: "20px" },
    urgencyHigh: { backgroundColor: "#f8d7da", color: "#721c24", padding: "3px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" },
    urgencyMedium: { backgroundColor: "#fff3cd", color: "#856404", padding: "3px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" },
    urgencyLow: { backgroundColor: "#d1ecf1", color: "#0c5460", padding: "3px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" },
    reportCard: { backgroundColor: "white", padding: "20px", borderRadius: "8px", marginBottom: "15px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", borderLeft: "4px solid #007bff" },
    filterContainer: { display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" },
    filterButton: { padding: "8px 16px", border: "1px solid #ddd", borderRadius: "20px", backgroundColor: "white", cursor: "pointer", fontSize: "14px", transition: "all 0.3s" },
    activeFilter: { backgroundColor: "#007bff", color: "white", borderColor: "#007bff" },
    statusBadge: { padding: "4px 8px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase" },
    statusPending: { backgroundColor: "#fff3cd", color: "#856404" },
    statusInProgress: { backgroundColor: "#cce7ff", color: "#004085" },
    statusResolved: { backgroundColor: "#d4edda", color: "#155724" },
    downloadButton: { padding: "10px 20px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "14px", marginBottom: "20px", transition: "background-color 0.3s" },
    logoutButton: { padding: "8px 16px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "14px" },
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setCourseData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFeedbackChange = (e) => {
    const { name, value } = e.target
    setFeedback((prev) => ({ ...prev, [name]: value }))
  }

  const assignCourse = () => {
    if (!courseData.selectedProgram || !courseData.selectedYear) {
      alert("Please select a program and year first!")
      return
    }
    if (!courseData.courseName) {
      alert("Please select a course/module!")
      return
    }
    if (!courseData.assignedLecturer) {
      alert("Please assign a lecturer!")
      return
    }

    const updatedPrograms = { ...fictPrograms }
    const timetable = updatedPrograms[courseData.selectedProgram].years[courseData.selectedYear].timetable

    const emptySlotIndex = timetable.findIndex((slot) => !slot.subject || slot.subject === "" || slot.subject === "-")
    if (emptySlotIndex !== -1) {
      timetable[emptySlotIndex].subject = courseData.courseName
      timetable[emptySlotIndex].lecturer = courseData.assignedLecturer

      setFictPrograms(updatedPrograms)
      alert(
        `Course ${courseData.courseName} assigned to ${courseData.assignedLecturer} for ${fictPrograms[courseData.selectedProgram].name} - ${fictPrograms[courseData.selectedProgram].years[courseData.selectedYear].name}!`,
      )

      setCourseData((prev) => ({
        ...prev,
        courseName: "",
        courseCode: "",
        assignedLecturer: "",
      }))
    } else {
      alert("No available time slots for this program/year!")
    }
  }

  const submitTimetable = async (programKey, yearKey) => {
    const timetableKey = `${programKey}-${yearKey}`
    const timetableData = fictPrograms[programKey].years[yearKey].timetable

    const assignedCourses = timetableData.filter(
      (session) => session.subject && session.subject !== "" && session.subject !== "-",
    )

    if (assignedCourses.length === 0) {
      alert("Please assign at least one course before submitting the timetable!")
      return
    }

    try {
      const token = localStorage.getItem("token")
      if (!token) {
        alert("Authentication token not found. Please login again.")
        return
      }

      console.log("[PL] Submitting timetable for:", programKey, yearKey)

      const response = await fetch(`${API_BASE_URL}/program-leader/timetables`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          program: programKey,
          year: yearKey,
          timetable: timetableData,
          semester: "Spring 2024"
        }),
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`)
      }

      if (data.success) {
        setSubmittedTimetables((prev) => ({
          ...prev,
          [timetableKey]: {
            program: fictPrograms[programKey].name,
            year: fictPrograms[programKey].years[yearKey].name,
            timetable: timetableData,
            submittedAt: new Date().toLocaleString(),
          },
        }))

        alert(`✓ Timetable approved and available to students!\nAssigned courses: ${assignedCourses.length}`)
        
        // Refresh the page data
        loadExistingTimetables()
      } else {
        alert("Error submitting timetable: " + data.error)
      }
    } catch (error) {
      console.error("[PL] Error submitting timetable:", error)
      alert("Error submitting timetable: " + error.message)
    }
  }

  // Function to approve a pending timetable
  const approveTimetable = (timetableKey) => {
    const timetableData = pendingTimetables[timetableKey]

    // Move from pending to submitted
    setSubmittedTimetables((prev) => ({
      ...prev,
      [timetableKey]: timetableData,
    }))

    // Remove from pending
    const newPending = { ...pendingTimetables }
    delete newPending[timetableKey]
    setPendingTimetables(newPending)

    alert(`Timetable for ${timetableData.program} - ${timetableData.year} has been approved and sent to students!`)
  }

  // Function to reject a pending timetable
  const rejectTimetable = (timetableKey) => {
    const timetableData = pendingTimetables[timetableKey]

    // Remove from pending
    const newPending = { ...pendingTimetables }
    delete newPending[timetableKey]
    setPendingTimetables(newPending)

    alert(`Timetable for ${timetableData.program} - ${timetableData.year} has been rejected!`)
  }

  // Function to submit feedback
  const submitFeedback = () => {
    if (!feedback.to || !feedback.subject || !feedback.message) {
      alert("Please fill in all required fields!")
      return
    }

    alert(
      `Feedback sent successfully!\n\nTo: ${feedback.to}\nSubject: ${feedback.subject}\nPriority: ${feedback.priority}\n\nMessage: ${feedback.message}`,
    )

    // Reset form
    setFeedback({
      to: "",
      subject: "",
      message: "",
      priority: "normal",
    })
  }

  // Function to load compiled reports (simulate API call)
  const loadCompiledReports = () => {
    setCompiledReports(sampleCompiledReports)
  }

  // Function to update report status
  const updateReportStatus = (reportId, newStatus) => {
    setCompiledReports((prev) =>
      prev.map((report) => (report.id === reportId ? { ...report, status: newStatus } : report)),
    )
  }

  // Function to download reports as Excel
  const downloadReportsAsExcel = () => {
    if (compiledReports.length === 0) {
      alert("No reports to download! Please load reports first.")
      return
    }

    // Create CSV content
    const headers = ["Program", "Course", "Report Type", "Description", "Submitted By", "Date", "Status", "Urgency"]
    const csvContent = [
      headers.join(","),
      ...compiledReports.map((report) =>
        [
          report.program,
          report.course,
          report.reportType,
          `"${report.description.replace(/"/g, '""')}"`,
          report.submittedBy,
          report.date,
          report.status,
          report.urgency,
        ].join(","),
      ),
    ].join("\n")

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "compiled_reports.csv"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    alert("Compiled reports downloaded as Excel (CSV) successfully!")
  }

  // Function to render compiled reports module
  const renderCompiledReportsModule = () => {
    const filteredReports =
      filterStatus === "all" ? compiledReports : compiledReports.filter((report) => report.status === filterStatus)

    return (
      <div style={styles.formContainer}>
        <h3 style={{ color: "#333", marginBottom: "20px" }}>Compile Reports</h3>
        <p style={{ color: "#666", marginBottom: "20px" }}>
          View and manage all course reports submitted by principal lecturers.
        </p>

        <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            style={styles.button}
            onClick={loadCompiledReports}
            onMouseOver={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
            onMouseOut={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
          >
            Load All Reports
          </button>

          {compiledReports.length > 0 && (
            <button
              style={styles.downloadButton}
              onClick={downloadReportsAsExcel}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#218838")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#28a745")}
            >
              Download as Excel
            </button>
          )}
        </div>

        {compiledReports.length > 0 && (
          <>
            <div style={styles.filterContainer}>
              <button
                style={{
                  ...styles.filterButton,
                  ...(filterStatus === "all" ? styles.activeFilter : {}),
                }}
                onClick={() => setFilterStatus("all")}
              >
                All Reports
              </button>
              <button
                style={{
                  ...styles.filterButton,
                  ...(filterStatus === "pending" ? styles.activeFilter : {}),
                }}
                onClick={() => setFilterStatus("pending")}
              >
                Pending
              </button>
              <button
                style={{
                  ...styles.filterButton,
                  ...(filterStatus === "in-progress" ? styles.activeFilter : {}),
                }}
                onClick={() => setFilterStatus("in-progress")}
              >
                In Progress
              </button>
              <button
                style={{
                  ...styles.filterButton,
                  ...(filterStatus === "resolved" ? styles.activeFilter : {}),
                }}
                onClick={() => setFilterStatus("resolved")}
              >
                Resolved
              </button>
            </div>

            <div style={{ marginBottom: "10px", color: "#666" }}>Showing {filteredReports.length} report(s)</div>

            {filteredReports.map((report) => (
              <div key={report.id} style={styles.reportCard}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "10px",
                  }}
                >
                  <div>
                    <h4 style={{ margin: "0 0 5px 0", color: "#333" }}>
                      {report.course}
                      <span
                        style={{
                          ...styles.statusBadge,
                          ...(report.status === "pending"
                            ? styles.statusPending
                            : report.status === "in-progress"
                              ? styles.statusInProgress
                              : styles.statusResolved),
                        }}
                      >
                        {report.status}
                      </span>
                    </h4>
                    <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
                      <strong>Program:</strong> {fictPrograms[report.program]?.name || report.program} |
                      <strong> Type:</strong> {report.reportType} |<strong> Submitted by:</strong> {report.submittedBy}{" "} |
                      <strong> Date:</strong> {report.date}
                    </p>
                  </div>
                  <span
                    style={
                      report.urgency === "high"
                        ? styles.urgencyHigh
                        : report.urgency === "medium"
                          ? styles.urgencyMedium
                          : styles.urgencyLow
                    }
                  >
                    {report.urgency.toUpperCase()} PRIORITY
                  </span>
                </div>

                <div style={{ backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "5px", marginBottom: "15px" }}>
                  <p style={{ margin: "0", lineHeight: "1.5" }}>{report.description}</p>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    style={{ ...styles.button, padding: "8px 16px", fontSize: "14px", backgroundColor: "#ffc107" }}
                    onClick={() => updateReportStatus(report.id, "in-progress")}
                    disabled={report.status === "in-progress"}
                  >
                    Mark In Progress
                  </button>
                  <button
                    style={{ ...styles.button, padding: "8px 16px", fontSize: "14px", backgroundColor: "#28a745" }}
                    onClick={() => updateReportStatus(report.id, "resolved")}
                    disabled={report.status === "resolved"}
                  >
                    Mark Resolved
                  </button>
                  <button
                    style={{ ...styles.button, padding: "8px 16px", fontSize: "14px", backgroundColor: "#6c757d" }}
                    onClick={() => updateReportStatus(report.id, "pending")}
                    disabled={report.status === "pending"}
                  >
                    Reopen
                  </button>
                </div>
              </div>
            ))}
          </>
        )}

        {compiledReports.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
            <p>No reports loaded. Click "Load All Reports" to view compiled reports from principal lecturers.</p>
          </div>
        )}
      </div>
    )
  }

  useEffect(() => {
    loadExistingTimetables()
  }, [])

  const loadExistingTimetables = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${API_BASE_URL}/program-leader/timetables`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("[PL] Loaded existing timetables:", data)

      if (data.success && data.data) {
        const submitted = {}
        data.data.forEach((timetable) => {
          const key = `${timetable.program}-${timetable.year}`
          submitted[key] = {
            program: fictPrograms[timetable.program]?.name || timetable.program,
            year: fictPrograms[timetable.program]?.years[timetable.year]?.name || timetable.year,
            timetable: timetable.timetable,
            submittedAt: new Date(timetable.approvedAt).toLocaleString(),
          }
        })
        setSubmittedTimetables(submitted)
      }
    } catch (error) {
      console.error("Error loading timetables:", error)
    }
  }

  // Function to render timetable overview with grouped categories
  const renderTimetableOverview = () => {
    return (
      <div style={styles.timetableContainer}>
        <h3 style={{ color: "#333", marginBottom: "20px" }}>Current Timetables Overview</h3>
        
        {Object.keys(programCategories).map((category) => (
          <div key={category}>
            <div style={styles.categoryHeader}>
              {category}
            </div>
            {programCategories[category].map((program) => (
              <div key={program} style={{ marginBottom: "25px" }}>
                <div style={styles.programHeader}>
                  {fictPrograms[program].name}
                </div>
                {Object.keys(fictPrograms[program].years).map((year) => {
                  const timetableData = fictPrograms[program].years[year].timetable
                  const assignedCount = timetableData.filter(
                    (session) => session.subject && session.subject !== "" && session.subject !== "-",
                  ).length
                  const totalSlots = timetableData.length

                  return (
                    <div
                      key={year}
                      style={{ marginBottom: "15px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "5px" }}
                    >
                      <h5 style={{ color: "#495057", marginBottom: "10px" }}>
                        {fictPrograms[program].years[year].name}
                        <span style={{ fontSize: "14px", color: "#6c757d", marginLeft: "10px" }}>
                          ({assignedCount}/{totalSlots} slots filled)
                        </span>
                      </h5>
                      <table style={styles.table}>
                        <thead>
                          <tr>
                            <th style={styles.tableHeader}>Day</th>
                            <th style={styles.tableHeader}>Time</th>
                            <th style={styles.tableHeader}>Subject</th>
                            <th style={styles.tableHeader}>Location</th>
                            <th style={styles.tableHeader}>Lecturer</th>
                          </tr>
                        </thead>
                        <tbody>
                          {timetableData.map((session, index) => (
                            <tr key={index}>
                              <td style={styles.tableCell}>{session.day}</td>
                              <td style={styles.tableCell}>{session.time}</td>
                              <td
                                style={{
                                  ...styles.tableCell,
                                  ...(!session.subject || session.subject === "" || session.subject === "-"
                                    ? styles.emptySlot
                                    : {}),
                                }}
                              >
                                {session.subject && session.subject !== "" && session.subject !== "-"
                                  ? session.subject
                                  : "Available slot"}
                              </td>
                              <td style={styles.tableCell}>{session.location}</td>
                              <td
                                style={{
                                  ...styles.tableCell,
                                  ...(!session.lecturer || session.lecturer === "" || session.lecturer === "-"
                                    ? styles.emptySlot
                                    : {}),
                                }}
                              >
                                {session.lecturer && session.lecturer !== "" && session.lecturer !== "-"
                                  ? session.lecturer
                                  : "Not assigned"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <button
                        style={{
                          ...styles.submitButton,
                          ...(submittedTimetables[`${program}-${year}`] ? styles.submittedButton : {}),
                        }}
                        onClick={() => submitTimetable(program, year)}
                        disabled={!!submittedTimetables[`${program}-${year}`]}
                        onMouseOver={(e) =>
                          !submittedTimetables[`${program}-${year}`] && (e.target.style.backgroundColor = "#218838")
                        }
                        onMouseOut={(e) =>
                          !submittedTimetables[`${program}-${year}`] && (e.target.style.backgroundColor = "#28a745")
                        }
                      >
                        {submittedTimetables[`${program}-${year}`]
                          ? "✓ Approved & Available to Students"
                          : "Approve & Submit to Students"}
                      </button>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  // Function to render monitoring module
  const renderMonitoringModule = () => {
    return (
      <div style={styles.monitoringContainer}>
        <h3 style={{ color: "#333", marginBottom: "20px" }}>Timetable Monitoring</h3>

        {/* Pending Timetables Section */}
        <div style={{ marginBottom: "30px" }}>
          <h4 style={{ color: "#ffc107", marginBottom: "15px" }}>Pending Timetables</h4>
          {Object.keys(pendingTimetables).length === 0 ? (
            <p>No pending timetables for review.</p>
          ) : (
            Object.keys(pendingTimetables).map((key) => (
              <div
                key={key}
                style={{
                  padding: "15px",
                  backgroundColor: "#fff3cd",
                  borderRadius: "5px",
                  marginBottom: "10px",
                  border: "1px solid #ffeaa7",
                }}
              >
                <h5>
                  {pendingTimetables[key].program} - {pendingTimetables[key].year}
                </h5>
                <p>
                  <strong>Submitted:</strong> {pendingTimetables[key].submittedAt}
                </p>
                <div>
                  <button
                    style={{ ...styles.button, backgroundColor: "#28a745", marginRight: "10px" }}
                    onClick={() => approveTimetable(key)}
                  >
                    Approve
                  </button>
                  <button style={{ ...styles.button, backgroundColor: "#dc3545" }} onClick={() => rejectTimetable(key)}>
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Approved Timetables Section */}
        <div>
          <h4 style={{ color: "#28a745", marginBottom: "15px" }}>Approved Timetables (Sent to Students)</h4>
          {Object.keys(submittedTimetables).length === 0 ? (
            <p>No approved timetables yet.</p>
          ) : (
            Object.keys(submittedTimetables).map((key) => (
              <div
                key={key}
                style={{
                  padding: "15px",
                  backgroundColor: "#d4edda",
                  borderRadius: "5px",
                  marginBottom: "10px",
                  border: "1px solid #c3e6cb",
                }}
              >
                <h5>
                  {submittedTimetables[key].program} - {submittedTimetables[key].year}
                </h5>
                <p>
                  <strong>Approved:</strong> {submittedTimetables[key].submittedAt}
                </p>
                <span style={{ ...styles.statusIndicator, ...styles.submittedStatus }}>Active for Students</span>
              </div>
            ))
          )}
        </div>
      </div>
    )
  }

  // Function to render feedback module
  const renderFeedbackModule = () => {
    return (
      <div style={styles.formContainer}>
        <h3 style={{ color: "#333", marginBottom: "20px" }}>Feedback to Principal Lecturer</h3>
        <p style={{ color: "#666", marginBottom: "20px" }}>
          Send feedback, suggestions, or concerns to principal lecturers or department heads.
        </p>

        <div style={styles.formGroup}>
          <label style={styles.label}>To *</label>
          <select name="to" value={feedback.to} onChange={handleFeedbackChange} style={styles.select}>
            <option value="">Select recipient...</option>
            {principalLecturers.map((lecturer, index) => (
              <option key={index} value={lecturer}>
                {lecturer}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Subject *</label>
          <input
            type="text"
            name="subject"
            value={feedback.subject}
            onChange={handleFeedbackChange}
            placeholder="Enter subject of your feedback..."
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Priority</label>
          <select name="priority" value={feedback.priority} onChange={handleFeedbackChange} style={styles.select}>
            <option value="low">Low Priority</option>
            <option value="normal">Normal Priority</option>
            <option value="high">High Priority</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Message *</label>
          <textarea
            name="message"
            value={feedback.message}
            onChange={handleFeedbackChange}
            placeholder="Type your feedback message here..."
            style={styles.textarea}
          />
        </div>

        <button
          style={styles.button}
          onClick={submitFeedback}
          onMouseOver={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
          onMouseOut={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
        >
          Send Feedback
        </button>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.headerBar}>
        <h2 style={{ margin: 0, color: "#333" }}>Program Leader Portal</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>Welcome, {userData?.name || userData?.email}</span>
          <button style={styles.logoutButton} onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div style={styles.moduleButtons}>
        <button
          style={{
            ...styles.button,
            ...(currentModule === "monitoring" ? styles.activeButton : {}),
          }}
          onClick={() => setCurrentModule("monitoring")}
        >
          Monitoring
        </button>
        <button
          style={{
            ...styles.button,
            ...(currentModule === "assignCourses" ? styles.activeButton : {}),
          }}
          onClick={() => setCurrentModule("assignCourses")}
        >
          Assign Courses
        </button>
        <button
          style={{
            ...styles.button,
            ...(currentModule === "compileReports" ? styles.activeButton : {}),
          }}
          onClick={() => setCurrentModule("compileReports")}
        >
          Compile Reports
        </button>
        <button
          style={{
            ...styles.button,
            ...(currentModule === "feedback" ? styles.activeButton : {}),
          }}
          onClick={() => setCurrentModule("feedback")}
        >
          Feedback
        </button>
      </div>

      {currentModule === "assignCourses" && (
        <div>
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "8px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#333", marginBottom: "20px" }}>Assign Courses to Lecturers</h3>

            <div style={styles.formGroup}>
              <label style={styles.label}>Select Program</label>
              <select
                name="selectedProgram"
                value={courseData.selectedProgram}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value="">Choose a program...</option>
                {Object.keys(fictPrograms).map((program) => (
                  <option key={program} value={program}>
                    {fictPrograms[program].name}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Select Year/Semester</label>
              <select
                name="selectedYear"
                value={courseData.selectedYear}
                onChange={handleInputChange}
                style={styles.select}
                disabled={!courseData.selectedProgram}
              >
                <option value="">Choose a year/semester...</option>
                {getAvailableYears().map((year) => (
                  <option key={year} value={year}>
                    {fictPrograms[courseData.selectedProgram].years[year].name}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Course Name</label>
              <select
                name="courseName"
                value={courseData.courseName}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value="">Select a course/module...</option>
                {allModules.map((module, index) => (
                  <option key={index} value={module}>
                    {module}
                  </option>
                ))}
              </select>
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Course Code</label>
              <input
                type="text"
                name="courseCode"
                value={courseData.courseCode}
                onChange={handleInputChange}
                placeholder="Enter course code"
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Assign to Lecturer</label>
              <select
                name="assignedLecturer"
                value={courseData.assignedLecturer}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value="">Select a lecturer...</option>
                {allLecturers.map((lecturer, index) => (
                  <option key={index} value={lecturer}>
                    {lecturer}
                  </option>
                ))}
              </select>
            </div>
            <button
              style={styles.button}
              onClick={assignCourse}
              onMouseOver={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
              onMouseOut={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
            >
              Assign Course
            </button>
          </div>

          {renderTimetableOverview()}
        </div>
      )}

      {currentModule === "monitoring" && renderMonitoringModule()}
      {currentModule === "compileReports" && renderCompiledReportsModule()}
      {currentModule === "feedback" && renderFeedbackModule()}
    </div>
  )
}

export default ProgramLeader
