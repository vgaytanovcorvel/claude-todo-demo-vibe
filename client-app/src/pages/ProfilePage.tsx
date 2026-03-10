import { useState, useEffect, FormEvent } from 'react';
import Layout from '../components/Layout';
import { getProfile, updateProfile } from '../api/profileApi';
import { UserProfileDto } from '../types';

function ProfilePage() {
  const [profile, setProfile] = useState<UserProfileDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [editing, setEditing] = useState(false);
  const [editFirstName, setEditFirstName] = useState('');
  const [editLastName, setEditLastName] = useState('');
  const [saveLoading, setSaveLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProfile();
      setProfile(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to load profile.');
      }
    } finally {
      setLoading(false);
    }
  };

  const startEdit = () => {
    if (!profile) return;
    setEditFirstName(profile.firstName);
    setEditLastName(profile.lastName);
    setEditing(true);
    setSuccess('');
  };

  const cancelEdit = () => {
    setEditing(false);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editFirstName.trim() || !editLastName.trim()) {
      setError('First name and last name are required.');
      return;
    }

    setSaveLoading(true);
    setError('');
    try {
      const updated = await updateProfile({
        firstName: editFirstName.trim(),
        lastName: editLastName.trim(),
      });
      setProfile(updated);
      setEditing(false);
      setSuccess('Profile updated successfully.');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to update profile.');
      }
    } finally {
      setSaveLoading(false);
    }
  };

  const formatDate = (dateStr: string | null | undefined): string => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Layout>
      <div className="profile-page">
        <h1>My Profile</h1>

        {error && (
          <div className="alert alert-error">
            {error}
            <button className="alert-dismiss" onClick={() => setError('')}>
              &times;
            </button>
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            {success}
            <button className="alert-dismiss" onClick={() => setSuccess('')}>
              &times;
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <p>Loading profile...</p>
          </div>
        ) : profile ? (
          <div className="card profile-card">
            {editing ? (
              <form onSubmit={handleSave}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="label" htmlFor="edit-first">First Name</label>
                    <input
                      id="edit-first"
                      type="text"
                      className="input"
                      value={editFirstName}
                      onChange={(e) => setEditFirstName(e.target.value)}
                      disabled={saveLoading}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="label" htmlFor="edit-last">Last Name</label>
                    <input
                      id="edit-last"
                      type="text"
                      className="input"
                      value={editLastName}
                      onChange={(e) => setEditLastName(e.target.value)}
                      disabled={saveLoading}
                      required
                    />
                  </div>
                </div>

                <div className="profile-info">
                  <div className="profile-field">
                    <span className="profile-label">Email</span>
                    <span className="profile-value">{profile.email}</span>
                  </div>
                  <div className="profile-field">
                    <span className="profile-label">Member since</span>
                    <span className="profile-value">{formatDate(profile.createdAt)}</span>
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={saveLoading}
                  >
                    {saveLoading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={cancelEdit}
                    disabled={saveLoading}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="profile-info">
                  <div className="profile-field">
                    <span className="profile-label">First Name</span>
                    <span className="profile-value">{profile.firstName}</span>
                  </div>
                  <div className="profile-field">
                    <span className="profile-label">Last Name</span>
                    <span className="profile-value">{profile.lastName}</span>
                  </div>
                  <div className="profile-field">
                    <span className="profile-label">Email</span>
                    <span className="profile-value">{profile.email}</span>
                  </div>
                  <div className="profile-field">
                    <span className="profile-label">Member since</span>
                    <span className="profile-value">{formatDate(profile.createdAt)}</span>
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn btn-primary" onClick={startEdit}>
                    Edit Profile
                  </button>
                </div>
              </>
            )}
          </div>
        ) : null}
      </div>
    </Layout>
  );
}

export default ProfilePage;
