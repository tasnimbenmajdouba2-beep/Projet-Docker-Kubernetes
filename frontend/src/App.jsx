
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Search,
  Plus,
  Trash2,
  Pencil,
  X,
  Menu,
  Bell,
  ChevronDown,
  ArrowUpRight,
  BookOpen,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  UserRound,
  Mail,
  Layers3,
} from "lucide-react";
import "./App.css";

const API_URL = "/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedSpeciality, setSelectedSpeciality] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    speciality: "",
  });

  // Load students from backend
  async function loadStudents() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load students.");
      }

      const data = await response.json();
      setStudents(Array.isArray(data) ? data : [data]);
    } catch {
      setError(
        "Cannot connect to the server. Make sure the Backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  // Get available specialities
  const specialities = useMemo(() => {
    return [
      "All",
      ...new Set(students.map((student) => student.speciality)),
    ];
  }, [students]);

  // Search and filter students
  const filteredStudents = students.filter((student) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      student.name?.toLowerCase().includes(searchValue) ||
      student.email?.toLowerCase().includes(searchValue) ||
      student.speciality?.toLowerCase().includes(searchValue);

    const matchesSpeciality =
      selectedSpeciality === "All" ||
      student.speciality === selectedSpeciality;

    return matchesSearch && matchesSpeciality;
  });

  // Reset form and close modal
  function resetForm() {
    setForm({
      name: "",
      email: "",
      speciality: "",
    });
    setEditingStudent(null);
    setShowModal(false);
  }

  // Open Add Student modal
  function openAddModal() {
    setForm({
      name: "",
      email: "",
      speciality: "",
    });
    setEditingStudent(null);
    setError("");
    setSuccess("");
    setShowModal(true);
  }

  // Add a new student
  async function addStudent(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add student.");
      }

      setStudents((previous) => [...previous, data]);
      setForm({
        name: "",
        email: "",
        speciality: "",
      });
      setEditingStudent(null);
      setShowModal(false);
      setSuccess("Student added successfully!");
    } catch (err) {
      setError(err.message || "An error occurred.");
    }
  }

  // Open Edit Student modal
  function openEditModal(student) {
    setEditingStudent(student);

    setForm({
      name: student.name,
      email: student.email,
      speciality: student.speciality,
    });

    setError("");
    setSuccess("");
    setShowModal(true);
  }

  // Update an existing student
  async function updateStudent(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!editingStudent) return;

    try {
      const response = await fetch(
        `${API_URL}/${editingStudent._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to update student."
        );
      }

      setStudents((previous) =>
        previous.map((student) =>
          student._id === editingStudent._id
            ? data.student
            : student
        )
      );

      setForm({
        name: "",
        email: "",
        speciality: "",
      });

      setEditingStudent(null);
      setShowModal(false);
      setSuccess("Student updated successfully!");
    } catch (err) {
      setError(err.message || "An error occurred.");
    }
  }

  // Delete a student
  async function deleteStudent(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete student.");
      }

      setStudents((previous) =>
        previous.filter((student) => student._id !== id)
      );

      setSuccess("Student deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app-layout">
      <aside
        className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}
      >
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>

          <div>
            <h2>EduManage</h2>
            <span>STUDENT PORTAL</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </a>

          <a href="#students" className="nav-link">
            <Users size={19} />
            <span>Students</span>
            <span className="nav-count">{students.length}</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <BookOpen size={20} />
            </div>

            <strong>Student Management</strong>
            <p>Manage your students in one place.</p>
          </div>

          <div className="profile">
            <div className="avatar">TM</div>

            <div className="profile-info">
              <strong>Administrator</strong>
              <span>Admin account</span>
            </div>

            <ChevronDown size={17} />
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <span className="breadcrumb">Pages / Overview</span>
              <h1>Dashboard</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" title="Notifications">
              <Bell size={19} />
              <span className="notification-dot"></span>
            </button>

            <div className="topbar-date">
              Student Management System
            </div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <span className="eyebrow">OVERVIEW</span>
            <h2>Welcome back, Administrator 👋</h2>
            <p>Here is what's happening with your students today.</p>
          </div>

          <button
            className="primary-button"
            onClick={openAddModal}
          >
            <Plus size={19} />
            Add new student
          </button>
        </section>

        {error && (
          <div className="alert error-alert">
            <AlertCircle size={19} />
            <span>{error}</span>
            <button onClick={() => setError("")}>
              <X size={17} />
            </button>
          </div>
        )}

        {success && (
          <div className="alert success-alert">
            <CheckCircle2 size={19} />
            <span>{success}</span>
            <button onClick={() => setSuccess("")}>
              <X size={17} />
            </button>
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon purple">
                <Users size={22} />
              </div>

              <span className="stat-trend">
                Live data <ArrowUpRight size={14} />
              </span>
            </div>

            <p>Total Students</p>
            <h3>{students.length}</h3>
            <span className="stat-description">
              Registered students
            </span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon orange">
                <Layers3 size={22} />
              </div>
            </div>

            <p>Specialities</p>
            <h3>{specialities.length - 1}</h3>
            <span className="stat-description">
              Academic specialities
            </span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon blue">
                <GraduationCap size={22} />
              </div>
            </div>

            <p>System Status</p>
            <h3 className="status-online">Online</h3>
            <span className="stat-description">
              Student API connection
            </span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon green">
                <BookOpen size={22} />
              </div>
            </div>

            <p>Displayed Students</p>
            <h3>{filteredStudents.length}</h3>
            <span className="stat-description">
              Based on current filters
            </span>
          </div>
        </section>

        <section className="students-section" id="students">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MANAGEMENT</span>
              <h2>Students Directory</h2>
              <p>Manage and organize all registered students.</p>
            </div>

            <button
              className="refresh-button"
              onClick={loadStudents}
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          <div className="table-toolbar">
            <div className="search-box">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search by name, email or speciality..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={selectedSpeciality}
              onChange={(e) =>
                setSelectedSpeciality(e.target.value)
              }
              className="filter-select"
            >
              {specialities.map((speciality) => (
                <option key={speciality} value={speciality}>
                  {speciality === "All"
                    ? "All specialities"
                    : speciality}
                </option>
              ))}
            </select>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL ADDRESS</th>
                  <th>SPECIALITY</th>
                  <th>STUDENT ID</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      Loading students...
                    </td>
                  </tr>
                ) : filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      <UserRound size={30} />
                      <strong>No students found</strong>
                      <span>
                        Try another search or add a new student.
                      </span>
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student, index) => (
                    <tr key={student._id}>
                      <td>
                        <div className="student-cell">
                          <div
                            className={`student-avatar avatar-${index % 5}`}
                          >
                            {student.name?.charAt(0).toUpperCase()}
                          </div>

                          <strong>{student.name}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="email-cell">
                          <Mail size={15} />
                          {student.email}
                        </span>
                      </td>

                      <td>
                        <span className="speciality-badge">
                          {student.speciality}
                        </span>
                      </td>

                      <td>
                        <span className="id-cell">
                          {student._id?.slice(-8).toUpperCase()}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-button"
                            title="Edit student"
                            onClick={() => openEditModal(student)}
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            className="delete-button"
                            title="Delete student"
                            onClick={() =>
                              deleteStudent(student._id)
                            }
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <span>
              Showing <strong>{filteredStudents.length}</strong> of{" "}
              <strong>{students.length}</strong> students
            </span>

            <span className="data-source">
              Connected to MongoDB API
            </span>
          </div>
        </section>

        <footer className="footer">
          <span>
            © 2026 EduManage · Student Management System
          </span>
          <span>Powered by React & Node.js</span>
        </footer>
      </main>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={resetForm}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">
                  {editingStudent ? "EDIT RECORD" : "NEW RECORD"}
                </span>

                <h2>
                  {editingStudent
                    ? "Edit Student"
                    : "Add New Student"}
                </h2>

                <p>Enter the student's information below.</p>
              </div>

              <button
                className="modal-close"
                onClick={resetForm}
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={
                editingStudent ? updateStudent : addStudent
              }
            >
              <label>Full Name</label>
              <input
                required
                type="text"
                placeholder="e.g. Tasnim Majdouba"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />

              <label>Email Address</label>
              <input
                required
                type="email"
                placeholder="student@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />

              <label>Speciality</label>
              <input
                required
                type="text"
                placeholder="e.g. Genie Logiciel"
                value={form.speciality}
                onChange={(e) =>
                  setForm({
                    ...form,
                    speciality: e.target.value,
                  })
                }
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  {editingStudent ? (
                    "Save Changes"
                  ) : (
                    <>
                      <Plus size={18} />
                      Add Student
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
