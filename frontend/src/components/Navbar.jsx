import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <nav className="navbar">
            <Link
                className="brand"
                to={isAuthenticated ? '/employees' : '/login'}
            >
                EmployeeHub
            </Link>

            <div className="nav-links">
                {isAuthenticated ? (
                    <>
                        <Link to="/employees">Employees</Link>
                        <Link to="/employees/add">Add Employee</Link>
                        <button onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
