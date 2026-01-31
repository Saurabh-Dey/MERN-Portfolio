import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiCode, FiBriefcase } from 'react-icons/fi';

const About = () => {
    const [info, setInfo] = useState({});
    const [education, setEducation] = useState([]);
    const [technologies, setTechnologies] = useState([]);
    const [workExperience, setWorkExperience] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const infoRes = await axios.get('http://localhost:5000/api/info');
                const eduRes = await axios.get('http://localhost:5000/api/education');
                const techRes = await axios.get('http://localhost:5000/api/technologies');
                const workRes = await axios.get('http://localhost:5000/api/work-experience');
                setInfo(infoRes.data);
                setEducation(eduRes.data);
                setTechnologies(techRes.data);
                setWorkExperience(workRes.data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Group technologies by category
    const groupedTechnologies = technologies.reduce((acc, tech) => {
        const category = tech.category || 'Other';
        if (!acc[category]) acc[category] = [];
        acc[category].push(tech);
        return acc;
    }, {});

    const getCategoryGradient = (category) => {
        const gradients = {
            'Frontend': 'from-blue-500 to-cyan-500',
            'Backend': 'from-green-500 to-emerald-500',
            'Languages': 'from-purple-500 to-pink-500',
            'Databases': 'from-orange-500 to-amber-500',
            'Tools': 'from-rose-500 to-red-500',
            'Other': 'from-gray-500 to-slate-500'
        };
        return gradients[category] || gradients['Other'];
    };

    const getProgressColor = (proficiency) => {
        if (proficiency >= 80) return 'from-green-500 to-emerald-500';
        if (proficiency >= 60) return 'from-blue-500 to-indigo-500';
        if (proficiency >= 40) return 'from-yellow-500 to-orange-500';
        return 'from-red-500 to-pink-500';
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600"></div>
            </div>
        );
    }

    return (
        <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
            {/* Animated Background Circles - Adjusted for Dark Theme */}
            <div className="absolute inset-0 z-0 opacity-20">
                <motion.div
                    className="absolute top-[-5%] right-[10%] w-96 h-96 bg-purple-900 rounded-full blur-[100px]"
                    animate={{
                        x: [0, -50, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 14,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                />
                <motion.div
                    className="absolute bottom-[5%] right-[20%] w-72 h-72 bg-blue-900 rounded-full blur-[100px]"
                    animate={{
                        x: [0, 30, 0],
                        y: [0, 40, 0],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 space-y-20">
                {/* Bio Section */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <div className="bg-[#1a1a2e]/50 backdrop-blur-lg rounded-3xl shadow-xl p-10 border border-purple-900/30">
                        {info.profileImage && (
                            <motion.img
                                src={info.profileImage.startsWith('http') ? info.profileImage : `http://localhost:5000${info.profileImage}`}
                                alt={info.name}
                                className="w-36 h-36 rounded-full mx-auto mb-8 object-cover shadow-2xl border-4 border-purple-500/20 ring-4 ring-purple-900/20"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.2, duration: 0.5 }}
                            />
                        )}
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-white via-purple-200 to-gray-400 bg-clip-text text-transparent tracking-tight">
                            {info.name}
                        </h1>
                        <h2 className="text-xl md:text-2xl text-purple-400 mb-6 font-semibold">
                            {info.title}
                        </h2>
                        <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto font-light">
                            {info.bio}
                        </p>
                    </div>
                </motion.section>

                {/* Skills & Technologies Section */}
                {technologies.length > 0 && (
                    <section>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-4xl font-bold mb-10 text-white text-center"
                        >
                            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                                Skills & Technologies
                            </span>
                        </motion.h2>

                        <div className="space-y-8">
                            {Object.entries(groupedTechnologies).map(([category, techs], catIndex) => (
                                <motion.div
                                    key={category}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: catIndex * 0.1, duration: 0.5 }}
                                    className="bg-[#1a1a2e]/50 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-purple-900/30"
                                >
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className={`w-10 h-10 bg-gradient-to-br ${getCategoryGradient(category)} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                                            <FiCode size={18} />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-200">{category}</h3>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {techs.map((tech, index) => (
                                            <motion.div
                                                key={tech._id}
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: index * 0.05, duration: 0.3 }}
                                                className="group bg-[#050011]/50 p-4 rounded-xl border border-purple-900/20 hover:border-purple-500/40 transition-all duration-300"
                                            >
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="font-semibold text-gray-300 group-hover:text-purple-400 transition-colors">
                                                        {tech.name}
                                                    </span>
                                                    <span className="text-sm font-medium text-purple-400">
                                                        {tech.proficiency}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                                                    <motion.div
                                                        className={`h-full rounded-full bg-gradient-to-r ${getProgressColor(tech.proficiency)}`}
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${tech.proficiency}%` }}
                                                        transition={{ delay: 0.3 + index * 0.05, duration: 0.8, ease: "easeOut" }}
                                                    />
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Work Experience Section */}
                {workExperience.length > 0 && (
                    <section>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-4xl font-bold mb-10 text-white text-center"
                        >
                            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                                Work Experience
                            </span>
                        </motion.h2>

                        <div className="space-y-6">
                            {workExperience.map((exp, index) => (
                                <motion.div
                                    key={exp._id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.15, duration: 0.5 }}
                                    className="group bg-[#1a1a2e]/50 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-purple-900/30 hover:bg-[#1a1a2e]/80 hover:border-purple-500/40 transition-all duration-300"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                                                <FiBriefcase size={22} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl md:text-2xl font-bold text-gray-200 group-hover:text-purple-400 transition-colors">
                                                    {exp.position}
                                                </h3>
                                                <p className="text-purple-400 font-semibold">{exp.company}</p>
                                            </div>
                                        </div>
                                        <span className="mt-3 md:mt-0 inline-block px-4 py-1.5 bg-purple-900/30 rounded-full text-purple-300 text-sm font-medium border border-purple-700/30">
                                            {exp.duration}
                                        </span>
                                    </div>
                                    <div 
                                        className="text-gray-400 leading-relaxed prose prose-invert max-w-none"
                                        dangerouslySetInnerHTML={{ __html: exp.description }}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education Section */}
                <section>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-4xl font-bold mb-10 text-white text-center"
                    >
                        <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                            Education
                        </span>
                    </motion.h2>

                    <div className="space-y-6">
                        {education.map((edu, index) => (
                            <motion.div
                                key={edu._id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.15, duration: 0.5 }}
                                className="group bg-[#1a1a2e]/50 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-purple-900/30 hover:bg-[#1a1a2e]/80 transition-all duration-300"
                            >
                                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                                    <h3 className="text-xl md:text-2xl font-bold text-gray-200 group-hover:text-purple-400 transition-colors">
                                        {edu.institution}
                                    </h3>
                                    <span className="mt-2 md:mt-0 px-4 py-1.5 bg-purple-900/30 rounded-full text-purple-300 text-sm font-medium border border-purple-700/30">
                                        {edu.duration}
                                    </span>
                                </div>
                                <h4 className="text-lg font-semibold text-purple-400 mb-3">
                                    {edu.degree}
                                </h4>
                                <p className="text-gray-400 leading-relaxed font-light">
                                    {edu.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;

