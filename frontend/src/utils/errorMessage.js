export function getErrorMessage(error) {
    if (!error.response) {
        return 'Unable to connect to the server. Please try again.';
    }

    const status = error.response.status;
    const message = error.response.data?.message;

    switch (status) {
        case 400:
            return message || 'Please check the information provided.';
        case 401:
            return message || 'Invalid credentials or expired session.';
        case 403:
            return 'You do not have permission to access this employee.';
        case 404:
            return 'The requested information was not found.';
        case 409:
            return message || 'This account already exists.';
        case 429:
            return 'Too many attempts. Please try again later.';
        default:
            return 'Something went wrong. Please try again.';
    }
}
