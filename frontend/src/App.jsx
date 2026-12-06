import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Employees from './pages/Employees';
import EmployeeDetails from './pages/EmployeeDetails';
import NotFound from './pages/NotFound';

import './styles/main.css';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Navbar />

                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/login" replace />}
                    />

                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    <Route element={<ProtectedRoute />}>
                        <Route
                            path="/employees"
                            element={<Employees />}
                        />

                        <Route
                            path="/employees/add"
                            element={
                                <div className="page-container">
                                    <h1>Add Employee</h1>
                                </div>
                            }
                        />

                        <Route
                            path="/employees/:id"
                            element={<EmployeeDetails />}
                        />

                        <Route
                            path="/employees/:id/edit"
                            element={
                                <div className="page-container">
                                    <h1>Edit Employee</h1>
                                </div>
                            }
                        />
                    </Route>

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
