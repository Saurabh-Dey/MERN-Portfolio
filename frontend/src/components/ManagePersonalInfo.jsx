import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ManagePersonalInfo = () => {
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [token, setToken] = useState(user?.token);

    const [formData, setFormData] = useState({
        name: '',
        title: '',
        bio: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        twitter: '',
        instagram: '',
        profileImage: '' // URL
        // resume: '' // Not implementing upload for simplify now
    });

    useEffect(() => {
        if (user && user.token) {
            setToken(user.token);
        }
        fetchInfo();
    }, [user]);

    const fetchInfo = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/info');
            if (data && data._id) {
                setFormData({
                    name: data.name || '',
                    title: data.title || '',
                    bio: data.bio || '',
                    email: data.email || '',
                    phone: data.phone || '',
                    location: data.location || '',
                    linkedin: data.socialLinks?.linkedin || '',
                    github: data.socialLinks?.github || '',
                    twitter: data.socialLinks?.twitter || '',
                    instagram: data.socialLinks?.instagram || '',
                    profileImage: data.profileImage || ''
                });
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching info', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Simple text input for image URL for now to save time, or use upload if preferred. 
    // Let's stick to text URL or simple file upload like projects if user wants.
    // For now, let's allow updating profile image via URL or same upload mechanism.
    // We'll reuse the upload mechanism.

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadData = new FormData();
        uploadData.append('image', file);

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`
                }
            };
            const { data } = await axios.post('http://localhost:5000/api/upload', uploadData, config);
            setFormData({ ...formData, profileImage: `http://localhost:5000${data}` }); // Store full URL or relative
        } catch (error) {
            toast.error('Image upload failed');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const infoData = {
            name: formData.name,
            title: formData.title,
            bio: formData.bio,
            email: formData.email,
            phone: formData.phone,
            location: formData.location,
            profileImage: formData.profileImage,
            socialLinks: {
                linkedin: formData.linkedin,
                github: formData.github,
                twitter: formData.twitter,
                instagram: formData.instagram
            }
        };

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            };

            await axios.post('http://localhost:5000/api/info', infoData, config);
            toast.success('Profile updated successfully!');
        } catch (error) {
            console.error('Error updating info', error);
            toast.error('Error updating profile');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-2xl font-extrabold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Personal Information
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center gap-6 p-6 bg-[#1a1a2e]/60 backdrop-blur-md rounded-2xl border border-purple-500/20">
                    <div className="shrink-0">
                        {formData.profileImage ? (
                            <img
                                className="h-28 w-28 object-cover rounded-full shadow-lg border-4 border-purple-500/30 ring-4 ring-purple-900/30"
                                src={formData.profileImage}
                                alt="Profile"
                            />
                        ) : (
                            <div className="h-28 w-28 bg-gradient-to-r from-purple-900/50 to-indigo-900/50 rounded-full flex items-center justify-center text-gray-400 text-sm font-medium border border-purple-500/20">
                                No Image
                            </div>
                        )}
                    </div>
                    <label className="block flex-1">
                        <span className="text-sm font-semibold text-gray-300 mb-2 block">Profile Photo</span>
                        <input
                            type="file"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-purple-600/20 file:text-purple-300 hover:file:bg-purple-600/30 cursor-pointer"
                        />
                    </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">Professional Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Bio</label>
                    <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleInputChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
                        rows="4"
                        required
                    ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">Phone</label>
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Location</label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                    />
                </div>

                <div className="pt-4">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded"></span>
                        Social Links
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">LinkedIn URL</label>
                            <input
                                type="text"
                                name="linkedin"
                                value={formData.linkedin}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">GitHub URL</label>
                            <input
                                type="text"
                                name="github"
                                value={formData.github}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">Twitter URL</label>
                            <input
                                type="text"
                                name="twitter"
                                value={formData.twitter}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">Instagram URL</label>
                            <input
                                type="text"
                                name="instagram"
                                value={formData.instagram}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
                >
                    Save Changes
                </button>
            </form>
        </div>
    );
};

export default ManagePersonalInfo;
