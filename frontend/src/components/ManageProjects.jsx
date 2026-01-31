import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiEdit2, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ManageProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProject, setCurrentProject] = useState(null);
    const { user } = useAuth();
    const [token, setToken] = useState(user?.token);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        image: null, // File object for upload
        technologies: '',
        liveLink: '',
        repoLink: ''
    });

    useEffect(() => {
        // user object might come from context, but token specifically is needed for headers
        // Assuming user object has token property as per login response
        if (user && user.token) {
            setToken(user.token);
        }
        fetchProjects();
    }, [user]);

    const fetchProjects = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/projects');
            setProjects(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching projects', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let imageUrl = currentProject?.image; // Default to existing image if editing

        // If a new file is providing, upload it first
        if (formData.image instanceof File) {
            const uploadData = new FormData();
            uploadData.append('image', formData.image);

            try {
                const config = {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        Authorization: `Bearer ${token}`
                    }
                };
                const { data } = await axios.post('http://localhost:5000/api/upload', uploadData, config);
                imageUrl = data;
            } catch (error) {
                console.error('Image upload failed', error);
                toast.error('Image upload failed');
                return;
            }
        }

        const projectData = {
            ...formData,
            image: imageUrl,
            technologies: formData.technologies.split(',').map(tech => tech.trim())
        };

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            };

            if (currentProject) {
                await axios.put(`http://localhost:5000/api/projects/${currentProject._id}`, projectData, config);
            } else {
                await axios.post('http://localhost:5000/api/projects', projectData, config);
            }

            closeModal();
            fetchProjects();
            toast.success('Project saved successfully');
        } catch (error) {
            console.error('Error saving project', error);
            toast.error('Error saving project');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };
                await axios.delete(`http://localhost:5000/api/projects/${id}`, config);
                toast.success('Project deleted successfully');
                fetchProjects();
            } catch (error) {
                console.error('Error deleting project', error);
                toast.error('Failed to delete project');
            }
        }
    };

    const openModal = (project = null) => {
        if (project) {
            setCurrentProject(project);
            setFormData({
                title: project.title,
                description: project.description,
                image: null, // Don't preload file input
                technologies: project.technologies.join(', '),
                liveLink: project.liveLink || '',
                repoLink: project.repoLink || ''
            });
        } else {
            setCurrentProject(null);
            setFormData({
                title: '',
                description: '',
                image: null,
                technologies: '',
                liveLink: '',
                repoLink: ''
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentProject(null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Projects
                </h2>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
                >
                    <FiPlus /> Add Project
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <div
                            key={project._id}
                            className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg execution border border-white/50 hover:shadow-xl transition-all duration-300 group dark:bg-gray-800/80 dark:border-gray-700"
                        >
                            <div className="relative h-44 overflow-hidden">
                                <img
                                    src={`http://localhost:5000${project.image}`}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-indigo-400">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2 font-light dark:text-gray-300">
                                    {project.description}
                                </p>
                                <div className="flex justify-end gap-2">
                                    <button
                                        onClick={() => openModal(project)}
                                        className="p-2.5 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-300 dark:text-indigo-400 dark:hover:bg-gray-700"
                                    >
                                        <FiEdit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(project._id)}
                                        className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300 dark:hover:bg-red-900/20"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </div>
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
                                {currentProject ? 'Edit Project' : 'Add Project'}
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
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white resize-none dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    rows="3"
                                    required
                                ></textarea>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Technologies (comma separated)</label>
                                    <input
                                        type="text"
                                        name="technologies"
                                        value={formData.technologies}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                        placeholder="React, Node.js, MongoDB"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Image</label>
                                    <input
                                        type="file"
                                        onChange={handleFileChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:file:bg-indigo-900/50 dark:file:text-indigo-300 dark:hover:bg-gray-750 dark:hover:file:bg-indigo-900/70"
                                        accept="image/*"
                                    />
                                    {currentProject && <span className="text-xs text-gray-500 mt-1 block dark:text-gray-400">Leave empty to keep current image</span>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Live Link</label>
                                    <input
                                        type="text"
                                        name="liveLink"
                                        value={formData.liveLink}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-gray-300">Repo Link</label>
                                    <input
                                        type="text"
                                        name="repoLink"
                                        value={formData.repoLink}
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-750"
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
                                    Save Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageProjects;
