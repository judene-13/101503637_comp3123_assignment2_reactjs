import { useState } from 'react';

function ProfilePicture({ employee, large = false }) {
    const [imageError, setImageError] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;
    const serverUrl = new URL(apiUrl).origin;

    const initials =
        (employee.first_name?.charAt(0) || '') +
        (employee.last_name?.charAt(0) || '');

    const className = large
        ? 'profile-picture profile-picture-large'
        : 'profile-picture';

    if (!employee.profile_picture || imageError) {
        return (
            <div className={`${className} profile-placeholder`}>
                {initials.toUpperCase()}
            </div>
        );
    }

    return (
        <img
            className={className}
            src={`${serverUrl}${employee.profile_picture}`}
            alt={`${employee.first_name} ${employee.last_name}`}
            onError={() => setImageError(true)}
        />
    );
}

export default ProfilePicture;
