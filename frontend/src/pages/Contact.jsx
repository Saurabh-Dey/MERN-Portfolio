import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';

const Contact = () => {
    const [info, setInfo] = useState({});

    useEffect(() => {
        const fetchInfo = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/info');
                setInfo(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchInfo();
    }, []);

    return (
        <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
             {/* Animated Background Circles */}
             <div className="absolute inset-0 z-0 opacity-20">
                <motion.div
                    className="absolute top-[5%] left-[10%] w-96 h-96 bg-purple-900 rounded-full blur-[100px]"
                    animate={{
                        x: [0, 60, 0],
                        y: [0, 40, 0],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                />
                <motion.div
                    className="absolute bottom-[10%] right-[5%] w-80 h-80 bg-blue-900 rounded-full blur-[100px]"
                    animate={{
                        x: [0, -50, 0],
                        y: [0, -40, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 14,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full bg-[#1a1a2e]/50 backdrop-blur-lg rounded-3xl shadow-xl p-10 md:p-14 text-center border border-purple-900/30"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent tracking-tight">
                        Get In Touch
                    </h2>
                    <p className="text-lg text-gray-300 mb-12 max-w-xl mx-auto font-light">
                        I'm currently available for freelance opportunities or full-time roles.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="group flex flex-col items-center p-8 bg-[#050011]/60 backdrop-blur-md rounded-2xl shadow-lg border border-purple-900/30 hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-full bg-purple-900/30 flex items-center justify-center mb-4">
                                <FiMail className="w-7 h-7 text-purple-400" />
                            </div>
                            <h3 className="font-bold text-gray-200 mb-2">Email</h3>
                            <a href={`mailto:${info.email}`} className="text-gray-400 hover:text-purple-400 break-all transition-colors font-light">
                                {info.email || 'email@example.com'}
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="group flex flex-col items-center p-8 bg-[#050011]/60 backdrop-blur-md rounded-2xl shadow-lg border border-purple-900/30 hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-full bg-purple-900/30 flex items-center justify-center mb-4">
                                <FiPhone className="w-7 h-7 text-purple-400" />
                            </div>
                            <h3 className="font-bold text-gray-200 mb-2">Phone</h3>
                            <p className="text-gray-400 font-light">{info.phone || 'N/A'}</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="group flex flex-col items-center p-8 bg-[#050011]/60 backdrop-blur-md rounded-2xl shadow-lg border border-purple-900/30 hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-full bg-purple-900/30 flex items-center justify-center mb-4">
                                <FiMapPin className="w-7 h-7 text-purple-400" />
                            </div>
                            <h3 className="font-bold text-gray-200 mb-2">Location</h3>
                            <p className="text-gray-400 font-light">{info.location || 'Remote'}</p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex justify-center gap-5"
                    >
                        {info.socialLinks?.github && (
                            <a href={info.socialLinks.github} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#050011] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all duration-300">
                                <FiGithub size={22} />
                            </a>
                        )}
                        {info.socialLinks?.linkedin && (
                            <a href={info.socialLinks.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#050011] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400 transition-all duration-300">
                                <FiLinkedin size={22} />
                            </a>
                        )}
                        {info.socialLinks?.twitter && (
                            <a href={info.socialLinks.twitter} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#050011] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-300 hover:border-blue-300 transition-all duration-300">
                                <FiTwitter size={22} />
                            </a>
                        )}
                        {info.socialLinks?.instagram && (
                            <a href={info.socialLinks.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#050011] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-pink-400 hover:border-pink-400 transition-all duration-300">
                                <FiInstagram size={22} />
                            </a>
                        )}
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
