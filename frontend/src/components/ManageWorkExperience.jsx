import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiEdit2, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import toast from 'react-hot-toast';

const ManageWorkExperience = () => {
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentExperience, setCurrentExperience] = useState(null);
    const { user } = useAuth();
    const [token, setToken] = useState(user?.token);

    const [formData, setFormData] = useState({
        company: '',
        position: '',
        duration: '',
        description: '',
        order: 0
    });

    useEffect(() => {
        if (user && user.token) {
            setToken(user.token);
        }
        fetchExperiences();
    }, [user]);

    const fetchExperiences = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/work-experience');
            setExperiences(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching experiences', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDescriptionChange = (value) => {
        setFormData({ ...formData, description: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            };

            if (currentExperience) {
                await axios.put(`http://localhost:5000/api/work-experience/${currentExperience._id}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/work-experience', formData, config);
            }

            closeModal();
            fetchExperiences();
            toast.success('Experience saved successfully');
        } catch (error) {
            console.error('Error saving experience', error);
            toast.error('Error saving experience');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this experience?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };
                await axios.delete(`http://localhost:5000/api/work-experience/${id}`, config);
                toast.success('Experience removed successfully');
                fetchExperiences();
            } catch (error) {
                console.error('Error deleting experience', error);
                toast.error('Failed to delete experience');
            }
        }
    };

    const openModal = (experience = null) => {
        if (experience) {
            setCurrentExperience(experience);
            setFormData({
                company: experience.company,
                position: experience.position,
                duration: experience.duration,
                description: experience.description,
                order: experience.order
            });
        } else {
            setCurrentExperience(null);
            setFormData({
                company: '',
                position: '',
                duration: '',
                description: '',
                order: 0
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentExperience(null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Work Experience
                </h2>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
                >
                    <FiPlus /> Add Experience
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {experiences.map((exp) => (
                        <div
                            key={exp._id}
                            className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 p-6 overflow-hidden dark:bg-gray-800/80 dark:border-gray-700"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">{exp.position}</h3>
                                    <p className="text-indigo-600 font-medium dark:text-indigo-400">{exp.company}</p>
                                    <p className="text-gray-500 text-sm mt-1 dark:text-gray-400">{exp.duration}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => openModal(exp)}
                                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors dark:text-indigo-400 dark:hover:bg-gray-700"
                                    >
                                        <FiEdit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(exp._id)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors dark:hover:bg-red-900/20"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            <div className="mt-4 prose prose-sm max-w-none text-gray-600 break-words dark:text-gray-300 dark:prose-invert" dangerouslySetInnerHTML={{ __html: exp.description }}></div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white/50 dark:bg-gray-900/95 dark:border-gray-700">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center sticky top-0 bg-white/95 backdrop-blur-xl dark:bg-gray-900/95 rounded-t-2xl z-10">
                            <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                                {currentExperience ? 'Edit Experience' : 'Add Experience'}
                            </h3>
                            <button
                                onClick={closeModal}
                                className="p-2 hover:bg-gray-100 rounded-xl transition-colors dark:text-gray-400 dark:hover:bg-gray-800"
                            >
                                <FiX size={22} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Company</label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Position</label>
                                    <input
                                        type="text"
                                        name="position"
                                        value={formData.position}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Duration</label>
                                    <input
                                        type="text"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                        placeholder="e.g. Jan 2022 - Present"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Order</label>
                                    <input
                                        type="number"
                                        name="order"
                                        value={formData.order}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Description</label>
                                <div className="bg-white rounded-xl overflow-hidden border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
                                    <ReactQuill
                                        theme="snow"
                                        value={formData.description}
                                        onChange={handleDescriptionChange}
                                        className="h-48 mb-12 dark:text-white"
                                    />
                                </div>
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
                                    Save Experience
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageWorkExperience;
