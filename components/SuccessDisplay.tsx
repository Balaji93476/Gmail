
import React from 'react';

const SuccessIcon = () => (
    <svg className="w-16 h-16 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
);

interface SuccessDisplayProps {
    email: string;
}

const SuccessDisplay: React.FC<SuccessDisplayProps> = ({ email }) => {
    return (
        <div className="text-center p-8">
            <SuccessIcon />
            <h2 className="mt-4 text-2xl font-bold text-gray-800">Registration Successful!</h2>
            <p className="mt-2 text-gray-600">
                Your account has been created. A confirmation link has been sent to your new email address:
            </p>
            <p className="mt-2 font-semibold text-blue-600">{email}</p>
            <button
                type="button"
                className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
                Continue to Gmail
            </button>
        </div>
    );
};

export default SuccessDisplay;
