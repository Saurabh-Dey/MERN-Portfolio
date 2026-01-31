import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiEdit2, FiTrash2, FiPlus, FiX, FiCode } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ManageTechnologies = () => {
    const [technologies, setTechnologies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTech, setCurrentTech] = useState(null);
    const { user } = useAuth();
    const [token, setToken] = useState(user?.token);

    const categories = ['Frontend', 'Backend', 'Languages', 'Databases', 'Tools', 'Other'];

    const [formData, setFormData] = useState({
        name: '',
        icon: '',
        category: 'Other',
        proficiency: 50
    });

    useEffect(() => {
        if (user && user.token) {
            setToken(user.token);
        }
        fetchTechnologies();
    }, [user]);

    const fetchTechnologies = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/technologies');
            setTechnologies(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching technologies', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'proficiency' ? parseInt(value) : value
        });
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

            if (currentTech) {
                await axios.put(`http://localhost:5000/api/technologies/${currentTech._id}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/technologies', formData, config);
            }

            closeModal();
            fetchTechnologies();
            toast.success('Technology saved successfully');
        } catch (error) {
            console.error('Error saving technology', error);
            toast.error('Error saving technology');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this technology?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };
                await axios.delete(`http://localhost:5000/api/technologies/${id}`, config);
                toast.success('Technology deleted successfully');
                fetchTechnologies();
            } catch (error) {
                console.error('Error deleting technology', error);
                toast.error('Failed to delete technology');
            }
        }
    };

    const openModal = (tech = null) => {
        if (tech) {
            setCurrentTech(tech);
            setFormData({
                name: tech.name,
                icon: tech.icon || '',
                category: tech.category,
                proficiency: tech.proficiency
            });
        } else {
            setCurrentTech(null);
            setFormData({
                name: '',
                icon: '',
                category: 'Other',
                proficiency: 50
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentTech(null);
    };

    const getCategoryColor = (category) => {
        const colors = {
            'Frontend': 'bg-blue-100 text-blue-700',
            'Backend': 'bg-green-100 text-green-700',
            'Languages': 'bg-purple-100 text-purple-700',
            'Databases': 'bg-orange-100 text-orange-700',
            'Tools': 'bg-pink-100 text-pink-700',
            'Other': 'bg-gray-100 text-gray-700'
        };
        return colors[category] || colors['Other'];
    };

    const getProgressColor = (proficiency) => {
        if (proficiency >= 80) return 'from-green-500 to-emerald-500';
        if (proficiency >= 60) return 'from-blue-500 to-indigo-500';
        if (proficiency >= 40) return 'from-yellow-500 to-orange-500';
        return 'from-red-500 to-pink-500';
    };

    const renderIcon = (icon) => {
        if (!icon) return <FiCode size={24} />;
        
        if (icon.startsWith('http') || icon.startsWith('data:')) {
            return <img src={icon} alt="tech icon" className="w-6 h-6 object-contain" />;
        }
        
        return <i className={`${icon} text-2xl`}></i>;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Technologies & Skills
                </h2>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
                >
                    <FiPlus /> Add Technology
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {technologies.map((tech) => (
                        <div
                            key={tech._id}
                            className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 group dark:bg-gray-800/80 dark:border-gray-700"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white shadow-lg flex-shrink-0">
                                        {renderIcon(tech.icon)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-indigo-400">
                                            {tech.name}
                                        </h3>
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getCategoryColor(tech.category)}`}>
                                            {tech.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => openModal(tech)}
                                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-300 dark:text-indigo-400 dark:hover:bg-gray-700"
                                    >
                                        <FiEdit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(tech._id)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300 dark:hover:bg-red-900/20"
                                    >
                                        <FiTrash2 size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className="mt-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-500 dark:text-gray-400">Proficiency</span>
                                    <span className="font-semibold text-gray-700 dark:text-gray-200">{tech.proficiency}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden dark:bg-gray-700">
                                    <div
                                        className={`h-full rounded-full bg-gradient-to-r ${getProgressColor(tech.proficiency)} transition-all duration-500`}
                                        style={{ width: `${tech.proficiency}%` }}
                                    ></div>
                                </div>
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
                                {currentTech ? 'Edit Technology' : 'Add Technology'}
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
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Technology Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    placeholder="e.g., React, Python, MongoDB"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Icon (optional)</label>
                                    <input
                                        type="text"
                                        name="icon"
                                        value={formData.icon}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                        placeholder="URL or devicon class (e.g. devicon-react-original)"
                                    />
                                    <a href="https://devicon.dev/" target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-500 hover:text-indigo-600 mt-1 block">Find icons on Devicon</a>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">
                                    Proficiency: <span className="text-indigo-600 dark:text-indigo-400">{formData.proficiency}%</span>
                                </label>
                                <input
                                    type="range"
                                    name="proficiency"
                                    min="0"
                                    max="100"
                                    value={formData.proficiency}
                                    onChange={handleInputChange}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:bg-gray-700"
                                />
                                <div className="flex justify-between text-xs text-gray-400 mt-1">
                                    <span>Beginner</span>
                                    <span>Intermediate</span>
                                    <span>Expert</span>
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


export default ManageTechnologies;
