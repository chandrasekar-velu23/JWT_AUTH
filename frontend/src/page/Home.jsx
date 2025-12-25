import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        
        navigate('/login');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#EBF2FF]">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <h1 className="text-3xl font-bold mb-4">Welcome to the Home Page!</h1>
                <p className="text-gray-600 mb-6">You are successfully logged in.</p>
                <button
                    onClick={handleLogout}
                    className="bg-green-400 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-500 transition duration-300"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Home;