
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<h1>Login</h1>} />
                <Route path="/signup" element={<h1>Signup</h1>} />
                <Route path="/employees" element={<h1>Employees</h1>} />
                <Route path="/employees/add" element={<h1>Add Employee</h1>} />
                <Route path="/employees/:id" element={<h1>Employee Details</h1>} />
                <Route path="/employees/:id/edit" element={<h1>Edit Employee</h1>} />
                <Route path="*" element={<h1>Page Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
