
import React, { useState, useCallback, useEffect } from 'react';
import { FormData, FormErrors } from './types';
import { GENDER_OPTIONS, MONTH_OPTIONS, MOCKED_TAKEN_USERNAMES } from './constants';
import InputField from './components/InputField';
import SelectField from './components/SelectField';
import SuccessDisplay from './components/SuccessDisplay';

const App: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        username: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
        recoveryEmail: '',
        dobDay: '',
        dobMonth: '',
        dobYear: '',
        gender: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [passwordMismatchError, setPasswordMismatchError] = useState<string>('');

    const validate = useCallback((data: FormData): FormErrors => {
        const newErrors: FormErrors = {};

        // First Name
        if (!data.firstName) newErrors.firstName = 'First name is required.';
        else if (data.firstName.length > 30) newErrors.firstName = 'First name cannot exceed 30 characters.';
        else if (!/^[a-zA-Z]+$/.test(data.firstName)) newErrors.firstName = 'First name must contain only letters.';

        // Last Name
        if (data.lastName && !/^[a-zA-Z]+$/.test(data.lastName)) newErrors.lastName = 'Last name must contain only letters.';
        else if (data.lastName.length > 30) newErrors.lastName = 'Last name cannot exceed 30 characters.';

        // Username
        if (!data.username) newErrors.username = 'Username is required.';
        else if (data.username.length < 6 || data.username.length > 30) newErrors.username = 'Username must be 6-30 characters long.';
        else if (!/^[a-zA-Z0-9.]+$/.test(data.username)) newErrors.username = 'Only letters, numbers, and periods are allowed.';
        else if (MOCKED_TAKEN_USERNAMES.includes(data.username.toLowerCase())) newErrors.username = 'This username is already taken.';

        // Password
        if (!data.password) newErrors.password = 'Password is required.';
        else if (data.password.length < 8 || data.password.length > 20) newErrors.password = 'Password must be 8-20 characters long.';
        else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/.test(data.password)) {
            newErrors.password = 'Must contain an uppercase, lowercase, number, and special character.';
        }

        // Confirm Password
        if (!data.confirmPassword) newErrors.confirmPassword = 'Please confirm your password.';
        else if (data.password !== data.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';

        // Phone Number
        if (!data.phoneNumber) newErrors.phoneNumber = 'Phone number is required.';
        else if (!/^\+?[0-9]{10,15}$/.test(data.phoneNumber.replace(/\s/g, ''))) newErrors.phoneNumber = 'Please enter a valid phone number (10-15 digits).';

        // Recovery Email
        if (data.recoveryEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.recoveryEmail)) newErrors.recoveryEmail = 'Please enter a valid email format.';
        else if (data.recoveryEmail.length > 50) newErrors.recoveryEmail = 'Email cannot exceed 50 characters.';

        // Date of Birth
        const day = parseInt(data.dobDay, 10);
        const month = parseInt(data.dobMonth, 10);
        const year = parseInt(data.dobYear, 10);

        if (!data.dobDay || !data.dobMonth || !data.dobYear) {
            newErrors.dobYear = 'Date of birth is required.';
        } else if (isNaN(day) || isNaN(month) || isNaN(year) || day < 1 || day > 31 || year < 1900 || year > new Date().getFullYear()) {
            newErrors.dobYear = 'Please enter a valid date.';
        } else {
            const birthDate = new Date(year, month - 1, day);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                 if (age -1 < 13) newErrors.dobYear = 'You must be at least 13 years old.';
            } else if (age < 13) {
                 newErrors.dobYear = 'You must be at least 13 years old.';
            }
        }
        
        // Gender
        if (!data.gender) newErrors.gender = 'Please select a gender.';

        return newErrors;
    }, []);

    useEffect(() => {
        const newErrors = validate(formData);
        setErrors(newErrors);
    }, [formData, validate]);

    // Clear password mismatch error when switching views (AC4)
    useEffect(() => {
        if (isSubmitted) {
            setPasswordMismatchError('');
        }
    }, [isSubmitted]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name } = e.target as { name: keyof FormData };
        setTouched(prev => ({ ...prev, [name]: true }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Clear password mismatch error on resubmission (AC5)
        setPasswordMismatchError('');
        
        setTouched({
          firstName: true, lastName: true, username: true, password: true,
          confirmPassword: true, phoneNumber: true, recoveryEmail: true,
          dobDay: true, dobMonth: true, dobYear: true, gender: true
        });
        const finalErrors = validate(formData);
        setErrors(finalErrors);
        
        // Check for password mismatch and set error below submit button (AC1, AC2)
        if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
            setPasswordMismatchError('Passwords do not match');
        }
        
        // Prevent registration when passwords don't match (AC3)
        if (Object.keys(finalErrors).length === 0) {
            setIsSubmitted(true);
        }
    };
    
    const GoogleLogo = () => (
      <svg className="w-8 h-8 mr-2" viewBox="0 0 48 48">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
        <path fill="none" d="M0 0h48v48H0z"></path>
      </svg>
    );

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-6 sm:p-8">
                {isSubmitted ? (
                    <SuccessDisplay email={`${formData.username}@gmail.com`} />
                ) : (
                    <>
                        <div className="text-center mb-6">
                            <div className="flex justify-center items-center mb-2">
                                <GoogleLogo />
                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Create your Account</h1>
                            </div>
                            <p className="text-gray-600">to continue to Gmail</p>
                        </div>

                        <form onSubmit={handleSubmit} noValidate className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                                <InputField id="firstName" name="firstName" label="First Name" type="text" value={formData.firstName} onChange={handleChange} onBlur={handleBlur} error={touched.firstName ? errors.firstName : ''} autoComplete="given-name" />
                                <InputField id="lastName" name="lastName" label="Last Name (optional)" type="text" value={formData.lastName} onChange={handleChange} onBlur={handleBlur} error={touched.lastName ? errors.lastName : ''} autoComplete="family-name" />
                            </div>

                            <div>
                                <InputField id="username" name="username" label="Username" type="text" value={formData.username} onChange={handleChange} onBlur={handleBlur} error={touched.username ? errors.username : ''} placeholder="you@gmail.com" autoComplete="username" />
                            </div>
                            
                            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                                <InputField id="password" name="password" label="Password" type="password" value={formData.password} onChange={handleChange} onBlur={handleBlur} error={touched.password ? errors.password : ''} autoComplete="new-password"/>
                                <InputField id="confirmPassword" name="confirmPassword" label="Confirm Password" type="password" value={formData.confirmPassword} onChange={handleChange} onBlur={handleBlur} error={touched.confirmPassword ? errors.confirmPassword : ''} autoComplete="new-password"/>
                            </div>
                            <p className="text-xs text-gray-500 px-1">Use 8 or more characters with a mix of letters, numbers & symbols.</p>

                            <InputField id="phoneNumber" name="phoneNumber" label="Phone Number" type="tel" value={formData.phoneNumber} onChange={handleChange} onBlur={handleBlur} error={touched.phoneNumber ? errors.phoneNumber : ''} autoComplete="tel"/>
                            <InputField id="recoveryEmail" name="recoveryEmail" label="Recovery Email (optional)" type="email" value={formData.recoveryEmail} onChange={handleChange} onBlur={handleBlur} error={touched.recoveryEmail ? errors.recoveryEmail : ''} autoComplete="email" />

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                                <div className="grid grid-cols-3 gap-3">
                                    <InputField id="dobDay" name="dobDay" label="" type="text" value={formData.dobDay} onChange={handleChange} onBlur={handleBlur} placeholder="Day" />
                                    <SelectField id="dobMonth" name="dobMonth" label="" value={formData.dobMonth} onChange={handleChange} onBlur={handleBlur} options={MONTH_OPTIONS} />
                                    <InputField id="dobYear" name="dobYear" label="" type="text" value={formData.dobYear} onChange={handleChange} onBlur={handleBlur} placeholder="Year" />
                                </div>
                                {touched.dobYear && errors.dobYear && <p className="mt-1 text-sm text-red-600">{errors.dobYear}</p>}
                            </div>

                            <SelectField id="gender" name="gender" label="Gender" value={formData.gender} onChange={handleChange} onBlur={handleBlur} error={touched.gender ? errors.gender : ''} options={GENDER_OPTIONS} />
                           
                            <button type="submit" className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-md font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                                Create Account
                            </button>
                            
                            {/* Password mismatch error below submit button (AC2) */}
                            {passwordMismatchError && (
                                <p className="text-sm text-red-600 text-center">{passwordMismatchError}</p>
                            )}
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default App;
