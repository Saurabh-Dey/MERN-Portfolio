import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiSave, FiLock, FiUser, FiCheckCircle } from 'react-icons/fi';

const ManageSettings = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        currentPassword: '',
        newUsername: user?.username || '',
        newPassword: '',
        confirmNewPassword: ''
    });

    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.newPassword && formData.newPassword !== formData.confirmNewPassword) {
            toast.error("New passwords don't match");
            return;
        }

        if (!formData.currentPassword) {
            toast.error("Current password is required");
            return;
        }

        setLoading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                }
            };

            const updateData = {
                currentPassword: formData.currentPassword,
                newUsername: formData.newUsername,
                newPassword: formData.newPassword
            };

            const { data } = await axios.put('http://localhost:5000/api/auth/update-credentials', updateData, config);
            
            toast.success('Credentials updated successfully');
            // Optionally update context or local storage if username changes, but auth context might handle it
            setFormData({
                currentPassword: '',
                newUsername: data.username,
                newPassword: '',
                confirmNewPassword: ''
            });

        } catch (error) {
            console.error('Error updating credentials', error);
            const message = error.response?.data?.message || 'Error updating credentials';
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Admin Settings
                </h2>
            </div>

            <div className="max-w-2xl mx-auto">
                <div className="bg-[#1a1a2e]/60 backdrop-blur-md rounded-2xl shadow-lg border border-purple-500/20 overflow-hidden p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        <div className="bg-purple-600/20 rounded-xl p-4 mb-6 flex items-start gap-3 border border-purple-500/20">
                            <FiCheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                            <p className="text-sm text-purple-200">
                                Use this form to update your admin username and password. You must provide your current password to authorize changes.
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2 dark:text-gray-300">
                                <FiUser className="text-indigo-500 dark:text-indigo-400"/> New Username
                            </label>
                            <input
                                type="text"
                                name="newUsername"
                                value={formData.newUsername}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                placeholder="Enter new username"
                            />
                        </div>

                         <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2 dark:text-gray-300">
                                <FiLock className="text-indigo-500 dark:text-indigo-400"/> New Password
                            </label>
                            <input
                                type="password"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                placeholder="Enter new password (leave empty to keep current)"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2 dark:text-gray-300">
                                <FiLock className="text-indigo-500 dark:text-indigo-400"/> Confirm New Password
                            </label>
                            <input
                                type="password"
                                name="confirmNewPassword"
                                value={formData.confirmNewPassword}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                placeholder="Confirm new password"
                            />
                        </div>

                        <div className="pt-6 border-t border-gray-100 dark:border-gray-700">
                            <label className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-2 dark:text-gray-200">
                                <FiLock className="text-red-500 dark:text-red-400"/> Current Password (Required)
                            </label>
                            <input
                                type="password"
                                name="currentPassword"
                                value={formData.currentPassword}
                                onChange={handleInputChange}
                                className="w-full border border-red-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all duration-300 bg-red-50 hover:bg-white dark:bg-red-900/20 dark:border-red-800 dark:text-white dark:hover:bg-red-900/30"
                                placeholder="Enter current password to save changes"
                                required
                            />
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-1"
                            >
                                {loading ? (
                                    <>Processing...</>
                                ) : (
                                    <>
                                        <FiSave /> Save Changes
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ManageSettings;
