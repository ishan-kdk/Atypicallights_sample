import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Images,
  Mail,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  Star,
  X,
  Menu,
  RefreshCw,
} from "lucide-react";

import "./admin.css";
import SettingsPanel from "./SettingsPanel";

const API = "http://localhost:5000/api";
const SERVER = "http://localhost:5000";

export default function Admin() {
  const [token, setToken] = useState(
    localStorage.getItem("adminToken") || ""
  );

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [photos, setPhotos] = useState([]);
  const [messages, setMessages] = useState([]);

  const [section, setSection] = useState("dashboard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: "Nature",
    location: "",
    description: "",
    featured: false,
    image: null,
  });

  function resetForm() {
    setForm({
      title: "",
      category: "Nature",
      location: "",
      description: "",
      featured: false,
      image: null,
    });

    setEditingPhoto(null);
    setShowForm(false);
  }

  async function login(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginForm),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("adminToken", data.token);
      setToken(data.token);
    } catch (err) {
      setError(err.message);
    }
  }

  function logout() {
    localStorage.removeItem("adminToken");
    setToken("");
    setPhotos([]);
    setMessages([]);
  }

  async function apiRequest(url, options = {}) {
    const res = await fetch(`${API}${url}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.headers || {}),
      },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  }

  async function loadPhotos() {
    const data = await apiRequest("/photos");
    setPhotos(data);
  }

  async function loadMessages() {
    const data = await apiRequest("/messages");
    setMessages(data);
  }

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      await Promise.all([
        loadPhotos(),
        loadMessages(),
      ]);
    } catch (err) {
      setError(err.message);

      if (
        err.message.toLowerCase().includes("token") ||
        err.message.toLowerCase().includes("authorized")
      ) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadDashboard();
    }
  }, [token]);

  function openAddForm() {
    resetForm();
    setShowForm(true);
  }

  function openEditForm(photo) {
    setEditingPhoto(photo);

    setForm({
      title: photo.title || "",
      category: photo.category || "Nature",
      location: photo.location || "",
      description: photo.description || "",
      featured: photo.featured || false,
      image: null,
    });

    setShowForm(true);
  }

  async function savePhoto(e) {
    e.preventDefault();
    setError("");

    try {
      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("category", form.category);
      formData.append("location", form.location);
      formData.append("description", form.description);
      formData.append("featured", String(form.featured));

      if (form.image) {
        formData.append("image", form.image);
      }

      const url = editingPhoto
        ? `/photos/${editingPhoto._id}`
        : "/photos";

      const method = editingPhoto ? "PUT" : "POST";

      const res = await fetch(`${API}${url}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Unable to save photo");
      }

      resetForm();
      await loadPhotos();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deletePhoto(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this photo?"
    );

    if (!confirmed) return;

    try {
      await apiRequest(`/photos/${id}`, {
        method: "DELETE",
      });

      await loadPhotos();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleFeatured(photo) {
    try {
      await apiRequest(`/photos/${photo._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          featured: !photo.featured,
        }),
      });

      await loadPhotos();
    } catch (err) {
      setError(err.message);
    }
  }

  async function markRead(message) {
    try {
      await apiRequest(`/messages/${message._id}/read`, {
        method: "PATCH",
      });

      await loadMessages();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteMessage(id) {
    const confirmed = window.confirm(
      "Delete this message?"
    );

    if (!confirmed) return;

    try {
      await apiRequest(`/messages/${id}`, {
        method: "DELETE",
      });

      await loadMessages();
    } catch (err) {
      setError(err.message);
    }
  }

  const unread = messages.filter(
    (message) => !message.read
  ).length;

  if (!token) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-box">
          <div className="admin-brand">
            ATYPICAL <span>LIGHTS.</span>
          </div>

          <p className="admin-eyebrow">
            ADMINISTRATION
          </p>

          <h1>Welcome back.</h1>

          <p className="admin-login-description">
            Sign in to manage your photography collection.
          </p>

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          <form onSubmit={login}>
            <label>Email address</label>

            <input
              type="email"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm({
                  ...loginForm,
                  email: e.target.value,
                })
              }
              placeholder="admin@example.com"
              required
            />

            <label>Password</label>

            <input
              type="password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({
                  ...loginForm,
                  password: e.target.value,
                })
              }
              placeholder="Enter your password"
              required
            />

            <button className="admin-primary-button">
              Sign in
            </button>
          </form>

          <a href="/" className="admin-back-link">
            ← Back to portfolio
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside
        className={`admin-sidebar ${
          mobileMenu ? "sidebar-open" : ""
        }`}
      >
        <div className="admin-brand">
          ATYPICAL <span>LIGHTS.</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <button
          className={`sidebar-item ${
            section === "dashboard" ? "selected" : ""
          }`}
          onClick={() => {
            setSection("dashboard");
            setMobileMenu(false);
          }}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </button>

        <button
          className={`sidebar-item ${
            section === "photos" ? "selected" : ""
          }`}
          onClick={() => {
            setSection("photos");
            setMobileMenu(false);
          }}
        >
          <Images size={18} />
          Photography
        </button>

        <button
          className={`sidebar-item ${
            section === "messages" ? "selected" : ""
          }`}
          onClick={() => {
            setSection("messages");
            setMobileMenu(false);
          }}
        >
          <Mail size={18} />
          Messages
          {unread > 0 && (
            <span className="sidebar-badge">
              {unread}
            </span>
          )}
        </button>

        <div className="sidebar-bottom">
          <a href="/" className="sidebar-item">
            View website ↗
          </a>

          <button
            className={`sidebar-item ${
              section === "settings" ? "selected" : ""
            }`}
            onClick={() => {
              setSection("settings");
              setMobileMenu(false);
            }}
          >
            <LayoutDashboard size={18} />
            Settings
          </button>

          <button
            className="sidebar-item logout-item"
            onClick={logout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu />
          </button>

          <div>
            <p className="admin-topbar-label">
              ATYPICAL LIGHTS / ADMIN
            </p>
          </div>

          <button
            className="admin-refresh"
            onClick={loadDashboard}
            title="Refresh data"
          >
            <RefreshCw size={17} />
          </button>
        </header>

        {error && (
          <div className="admin-error admin-main-error">
            {error}
          </div>
        )}

        {loading && (
          <div className="admin-loading">
            Loading dashboard...
          </div>
        )}

        {!loading && section === "dashboard" && (
          <section className="admin-content">
            <div className="admin-page-heading">
              <div>
                <p className="admin-eyebrow">
                  OVERVIEW
                </p>

                <h1>Dashboard</h1>

                <p>
                  Here's an overview of your photography website.
                </p>
              </div>
            </div>

            <div className="admin-stat-grid">
              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  <Images />
                </div>

                <p>Total photographs</p>

                <h2>{photos.length}</h2>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  <Star />
                </div>

                <p>Featured photographs</p>

                <h2>
                  {photos.filter((p) => p.featured).length}
                </h2>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  <Mail />
                </div>

                <p>Total messages</p>

                <h2>{messages.length}</h2>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  <Mail />
                </div>

                <p>Unread messages</p>

                <h2>{unread}</h2>
              </div>
            </div>

            <div className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <h2>Recent photographs</h2>
                  <p>Your latest uploaded work</p>
                </div>

                <button
                  className="admin-secondary-button"
                  onClick={() => setSection("photos")}
                >
                  View all
                </button>
              </div>

              <div className="admin-preview-grid">
                {photos.slice(0, 4).map((photo) => (
                  <div
                    className="admin-preview-card"
                    key={photo._id}
                  >
                    <img
                      src={`${SERVER}${photo.image}`}
                      alt={photo.title}
                    />

                    <p>{photo.title}</p>
                  </div>
                ))}
              </div>

              {photos.length === 0 && (
                <div className="admin-empty">
                  No photographs uploaded yet.
                </div>
              )}
            </div>

            <div className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <h2>Recent messages</h2>
                  <p>Latest visitor messages</p>
                </div>

                <button
                  className="admin-secondary-button"
                  onClick={() => setSection("messages")}
                >
                  View all
                </button>
              </div>

              {messages.slice(0, 3).map((message) => (
                <div
                  className="admin-message-preview"
                  key={message._id}
                >
                  <div>
                    <strong>{message.name}</strong>
                    <p>{message.email}</p>
                  </div>

                  <span
                    className={
                      message.read
                        ? "message-status read"
                        : "message-status unread"
                    }
                  >
                    {message.read ? "Read" : "Unread"}
                  </span>
                </div>
              ))}

              {messages.length === 0 && (
                <div className="admin-empty">
                  No messages received.
                </div>
              )}
            </div>
          </section>
        )}

        {!loading && section === "photos" && (
          <section className="admin-content">
            <div className="admin-page-heading">
              <div>
                <p className="admin-eyebrow">
                  COLLECTION
                </p>

                <h1>Photography</h1>

                <p>
                  Upload, edit and organize your photographs.
                </p>
              </div>

              <button
                className="admin-primary-button admin-add-button"
                onClick={openAddForm}
              >
                <Plus size={18} />
                Add photograph
              </button>
            </div>

            <div className="admin-photo-grid">
              {photos.map((photo) => (
                <div
                  className="admin-photo-card"
                  key={photo._id}
                >
                  <div className="admin-photo-image">
                    <img
                      src={`${SERVER}${photo.image}`}
                      alt={photo.title}
                    />

                    {photo.featured && (
                      <span className="featured-label">
                        FEATURED
                      </span>
                    )}
                  </div>

                  <div className="admin-photo-info">
                    <div>
                      <h3>{photo.title}</h3>

                      <p>
                        {photo.category}
                        {photo.location
                          ? ` · ${photo.location}`
                          : ""}
                      </p>
                    </div>

                    <div className="admin-photo-actions">
                      <button
                        onClick={() => toggleFeatured(photo)}
                        title="Toggle featured"
                      >
                        <Star
                          size={18}
                          fill={
                            photo.featured
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      <button
                        onClick={() => openEditForm(photo)}
                        title="Edit photo"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        className="delete-action"
                        onClick={() =>
                          deletePhoto(photo._id)
                        }
                        title="Delete photo"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {photos.length === 0 && (
              <div className="admin-empty">
                <Images size={40} />
                <h3>Your gallery is empty</h3>
                <p>
                  Upload your first photograph to get started.
                </p>
              </div>
            )}
          </section>
        )}

        {!loading && section === "messages" && (
          <section className="admin-content">
            <div className="admin-page-heading">
              <div>
                <p className="admin-eyebrow">
                  INBOX
                </p>

                <h1>Messages</h1>

                <p>
                  Manage messages from your visitors.
                </p>
              </div>
            </div>

            <div className="admin-panel">
              {messages.map((message) => (
                <div
                  className="admin-message-card"
                  key={message._id}
                >
                  <div className="admin-message-header">
                    <div>
                      <h3>{message.name}</h3>

                      <p>
                        {message.email}
                      </p>
                    </div>

                    <span
                      className={
                        message.read
                          ? "message-status read"
                          : "message-status unread"
                      }
                    >
                      {message.read ? "Read" : "Unread"}
                    </span>
                  </div>

                  <p className="message-subject">
                    {message.subject || "No subject"}
                  </p>

                  <p className="message-body">
                    {message.message}
                  </p>

                  <div className="admin-message-actions">
                    {!message.read && (
                      <button
                        className="admin-secondary-button"
                        onClick={() => markRead(message)}
                      >
                        Mark as read
                      </button>
                    )}

                    <button
                      className="admin-danger-button"
                      onClick={() =>
                        deleteMessage(message._id)
                      }
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {messages.length === 0 && (
                <div className="admin-empty">
                  <Mail size={40} />
                  <h3>Your inbox is empty</h3>
                </div>
              )}
            </div>
          </section>
        )}
        {!loading && section === "settings" && (
          <SettingsPanel token={token} />
        )}
      </main>

      {showForm && (
        <div
          className="admin-modal-backdrop"
          onClick={resetForm}
        >
          <div
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-heading">
              <div>
                <h2>
                  {editingPhoto
                    ? "Edit photograph"
                    : "Add photograph"}
                </h2>

                <p>
                  Enter the details for your photograph.
                </p>
              </div>

              <button
                className="admin-modal-close"
                onClick={resetForm}
              >
                <X />
              </button>
            </div>

            <form onSubmit={savePhoto}>
              <label>Photo title *</label>

              <input
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                  })
                }
                placeholder="Enter photo title"
                required
              />

              <label>Category *</label>

              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                  })
                }
              >
                <option>Nature</option>
                <option>Landscape</option>
                <option>Travel</option>
                <option>Wildlife</option>
                <option>Street</option>
                <option>Portrait</option>
                <option>Architecture</option>
                <option>Other</option>
              </select>

              <label>Location</label>

              <input
                value={form.location}
                onChange={(e) =>
                  setForm({
                    ...form,
                    location: e.target.value,
                  })
                }
                placeholder="e.g. Nepal"
              />

              <label>Description</label>

              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
                placeholder="Describe the photograph"
                rows={3}
              />

              <label>Image file *</label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) =>
                  setForm({
                    ...form,
                    image: e.target.files[0] || null,
                  })
                }
                required={!editingPhoto}
              />

              {editingPhoto && (
                <p className="admin-form-note">
                  Leave the image empty to keep the current image.
                </p>
              )}

              <label className="admin-featured-checkbox">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      featured: e.target.checked,
                    })
                  }
                />

                Feature this photograph
              </label>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-secondary-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-primary-button"
                >
                  {editingPhoto
                    ? "Save changes"
                    : "Upload photograph"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}