import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProfilePicture from './ProfilePicture';
import { getErrorMessage } from '../utils/errorMessage';
import '../styles/forms.css';

function EmployeeForm({ employee, onSubmit, buttonText }) {
    const [form, setForm] = useState({
        first_name: employee?.first_name || '',
        last_name: employee?.last_name || '',
        email: employee?.email || '',
        position: employee?.position || '',
        department: employee?.department || '',
        salary: employee?.salary ?? '',
        date_of_joining: employee?.date_of_joining?.slice(0, 10) || ''
    });

    const [picture, setPicture] = useState(null);
    const [preview, setPreview] = useState('');
    const [error, setError] = useState('');
    const [fileError, setFileError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!picture) {
            setPreview('');
            return;
        }

        const url = URL.createObjectURL(picture);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [picture]);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handlePicture = (event) => {
        const file = event.target.files[0];

        setFileError('');
        setPicture(null);

        if (!file) {
            return;
        }

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowedTypes.includes(file.type)) {
            setFileError('Only JPEG, PNG and WebP images are allowed.');
            event.target.value = '';
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setFileError('Profile picture must not exceed 2 MB.');
            event.target.value = '';
            return;
        }

        setPicture(file);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (fileError) {
            return;
        }

        const requiredFields = Object.values(form);

        if (requiredFields.some(value => !String(value).trim())) {
            setError('Please complete all required fields.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            setError('Please enter a valid email address.');
            return;
        }

        if (!Number.isFinite(Number(form.salary)) ||
            Number(form.salary) < 0) {
            setError('Please enter a valid salary.');
            return;
        }

        const data = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            data.append(key, String(value).trim());
        });

        if (picture) {
            data.append('profile_picture', picture);
        }

        setLoading(true);

        try {
            await onSubmit(data);
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="content-card employee-form"
            onSubmit={handleSubmit}
        >
            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            <section className="form-section">
                <h2>Profile Picture</h2>

                <div className="upload-section">
                    {preview ? (
                        <img
                            src={preview}
                            alt="Selected profile picture preview"
                            className="profile-picture profile-picture-large"
                        />
                    ) : (
                        <ProfilePicture
                            employee={employee || form}
                            large
                        />
                    )}

                    <div className="upload-controls">
                        <label htmlFor="profile_picture">
                            Choose profile picture
                        </label>

                        <input
                            id="profile_picture"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handlePicture}
                        />

                        <small>
                            JPEG, PNG or WebP. Maximum 2 MB.
                        </small>
                    </div>
                </div>

                {fileError && (
                    <p className="error-message" role="alert">
                        {fileError}
                    </p>
                )}
            </section>

            <section className="form-section">
                <h2>Personal Information</h2>

                <div className="form-grid">
                    <div>
                        <label htmlFor="first_name">First Name *</label>
                        <input
                            id="first_name"
                            name="first_name"
                            value={form.first_name}
                            onChange={handleChange}
                            maxLength={50}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="last_name">Last Name *</label>
                        <input
                            id="last_name"
                            name="last_name"
                            value={form.last_name}
                            onChange={handleChange}
                            maxLength={50}
                            required
                        />
                    </div>

                    <div className="form-full">
                        <label htmlFor="email">Email Address *</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
            </section>

            <section className="form-section">
                <h2>Employment Information</h2>

                <div className="form-grid">
                    <div>
                        <label htmlFor="position">Position *</label>
                        <input
                            id="position"
                            name="position"
                            value={form.position}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="department">Department *</label>
                        <input
                            id="department"
                            name="department"
                            value={form.department}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="salary">Annual Salary (CAD) *</label>
                        <input
                            id="salary"
                            name="salary"
                            type="number"
                            min="0"
                            step="0.01"
                            value={form.salary}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="date_of_joining">
                            Date of Joining *
                        </label>

                        <input
                            id="date_of_joining"
                            name="date_of_joining"
                            type="date"
                            value={form.date_of_joining}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
            </section>

            <div className="form-actions">
                <Link
                    to="/employees"
                    className="secondary-button action-link"
                >
                    Cancel
                </Link>

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading || Boolean(fileError)}
                >
                    {loading ? 'Saving...' : buttonText}
                </button>
            </div>
        </form>
    );
}

export default EmployeeForm;
