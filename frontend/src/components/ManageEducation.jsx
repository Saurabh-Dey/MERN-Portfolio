import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiEdit2, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ManageEducation = () => {
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentEducation, setCurrentEducation] = useState(null);
    const { user } = useAuth();
    const [token, setToken] = useState(user?.token);

    const [formData, setFormData] = useState({
        institution: '',
        degree: '',
        duration: '',
        description: '',
        achievements: ''
    });

    useEffect(() => {
        if (user && user.token) {
            setToken(user.token);
        }
        fetchEducation();
    }, [user]);

    const fetchEducation = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/education');
            setEducation(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching education', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const eduData = {
            ...formData,
            achievements: formData.achievements.split('\n').map(item => item.trim()).filter(item => item)
        };

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            };

            if (currentEducation) {
                await axios.put(`http://localhost:5000/api/education/${currentEducation._id}`, eduData, config);
            } else {
                await axios.post('http://localhost:5000/api/education', eduData, config);
            }

            closeModal();
            fetchEducation();
            toast.success('Education saved successfully');
        } catch (error) {
            console.error('Error saving education', error);
            toast.error('Error saving education');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this education entry?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };
                await axios.delete(`http://localhost:5000/api/education/${id}`, config);
                toast.success('Education deleted successfully');
                fetchEducation();
            } catch (error) {
                console.error('Error deleting education', error);
                toast.error('Failed to delete education');
            }
        }
    };

    const openModal = (edu = null) => {
        if (edu) {
            setCurrentEducation(edu);
            setFormData({
                institution: edu.institution,
                degree: edu.degree,
                duration: edu.duration,
                description: edu.description || '',
                achievements: edu.achievements ? edu.achievements.join('\n') : ''
            });
        } else {
            setCurrentEducation(null);
            setFormData({
                institution: '',
                degree: '',
                duration: '',
                description: '',
                achievements: ''
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentEducation(null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Education
                </h2>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
                >
                    <FiPlus /> Add Entry
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
                </div>
            ) : (
                <div className="space-y-4">
                    {education.map((edu) => (
                        <div
                            key={edu._id}
                            className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/50 flex justify-between items-start hover:shadow-xl transition-all duration-300 group overflow-hidden dark:bg-gray-800/80 dark:border-gray-700"
                        >
                            <div className="flex-1 min-w-0 pr-4">
                                <h3 className="font-bold text-lg text-gray-800 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-indigo-400">
                                    {edu.institution}
                                </h3>
                                <p className="text-purple-600 font-semibold dark:text-purple-400">{edu.degree}</p>
                                <p className="text-sm text-gray-500 mb-2 dark:text-gray-400">{edu.duration}</p>
                                <p className="text-gray-600 font-light break-words dark:text-gray-300">{edu.description}</p>
                            </div>
                            <div className="flex gap-2 flex-shrink-0">
                                <button
                                    onClick={() => openModal(edu)}
                                    className="p-2.5 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-300 dark:text-indigo-400 dark:hover:bg-gray-700"
                                >
                                    <FiEdit2 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(edu._id)}
                                    className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300 dark:hover:bg-red-900/20"
                                >
                                    <FiTrash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-lg border border-white/50 dark:bg-gray-900/95 dark:border-gray-700">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center sticky top-0 bg-white/95 backdrop-blur-xl dark:bg-gray-900/95 rounded-t-2xl z-10">
                            <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                                {currentEducation ? 'Edit Education' : 'Add Education'}
                            </h3>
                            <button
                                onClick={closeModal}
                                className="p-2 hover:bg-gray-100 rounded-xl transition-colors dark:text-gray-400 dark:hover:bg-gray-800"
                            >
                                <FiX size={22} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Institution</label>
                                <input
                                    type="text"
                                    name="institution"
                                    value={formData.institution}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Degree</label>
                                    <input
                                        type="text"
                                        name="degree"
                                        value={formData.degree}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Duration</label>
                                    <input
                                        type="text"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                        placeholder="e.g. 2018 - 2022"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white resize-none dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    rows="3"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Achievements (one per line)</label>
                                <textarea
                                    name="achievements"
                                    value={formData.achievements}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white resize-none dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    rows="3"
                                ></textarea>
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-5 py-2.5 text-gray-700 hover:bg-gray-100 rounded-xl font-medium transition-all duration-300 dark:text-gray-300 dark:hover:bg-gray-800"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageEducation;
