import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaJs, FaCss3, FaHtml5, FaGitAlt } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiMongodb, SiNextdotjs, SiExpress, SiFigma, SiFirebase } from 'react-icons/si';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/projects');
                setProjects(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const getTechIcon = (techName) => {
        const normalized = techName.toLowerCase();
        if (normalized.includes('react')) return <FaReact />;
        if (normalized.includes('node')) return <FaNodeJs />;
        if (normalized.includes('js') || normalized.includes('javascript')) return <FaJs />;
        if (normalized.includes('css')) return <FaCss3 />;
        if (normalized.includes('html')) return <FaHtml5 />;
        if (normalized.includes('git')) return <FaGitAlt />;
        if (normalized.includes('tailwind')) return <SiTailwindcss />;
        if (normalized.includes('ts') || normalized.includes('typescript')) return <SiTypescript />;
        if (normalized.includes('mongo')) return <SiMongodb />;
        if (normalized.includes('next')) return <SiNextdotjs />;
        if (normalized.includes('express')) return <SiExpress />;
        if (normalized.includes('figma')) return <SiFigma />;
        if (normalized.includes('firebase')) return <SiFirebase />;
        return null;
    };

    return (
        <div className="min-h-screen py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto mb-24"
            >
                <div className="flex items-center gap-4 mb-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-100">
                        Some Things I've Built
                    </h2>
                    <div className="h-[1px] bg-gray-700 flex-grow max-w-xs ml-4"></div>
                </div>
            </motion.div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
                </div>
            ) : (
                <div className="max-w-6xl mx-auto flex flex-col gap-24 md:gap-32">
                    {projects.map((project, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <motion.div
                                key={project._id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.8 }}
                                className="relative"
                            >
                                {/* Container for positioning */}
                                <div className={`flex flex-col md:flex-row ${isEven ? '' : 'md:flex-row-reverse'} items-center`}>
                                    
                                    {/* Project Image */}
                                    <div className="w-full md:w-[60%] relative">
                                        <a href={project.liveLink || '#'} target="_blank" rel="noopener noreferrer" className="block relative w-full h-64 md:h-[350px] rounded-lg overflow-hidden group">
                                            {/* Image Overlay/Tint */}
                                            <div className="absolute inset-0 bg-purple-900/40 mix-blend-multiply group-hover:bg-transparent transition-all duration-300 z-10"></div>
                                            <div className="absolute inset-0 bg-[#0a192f]/60 group-hover:bg-transparent transition-all duration-300 z-10"></div>
                                            
                                            {/* Actual Image */}
                                            <img 
                                                src={`http://localhost:5000${project.image}`} 
                                                alt={project.title} 
                                                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-300"
                                            />
                                        </a>
                                    </div>

                                    {/* Project Content - Overlapping */}
                                    <div className={`w-full md:w-[50%] relative z-20 mt-6 md:mt-0 ${isEven ? 'md:-ml-20 md:text-right' : 'md:-mr-20 md:text-left'}`}>
                                        <p className="font-mono text-purple-400 text-sm mb-2">Featured Project</p>
                                        <h3 className="text-2xl md:text-3xl font-bold text-gray-100 mb-4 hover:text-purple-400 transition-colors">
                                            <a href={project.liveLink || '#'} target="_blank" rel="noopener noreferrer">{project.title}</a>
                                        </h3>

                                        {/* Glassmorphic Description Box */}
                                        <div className="bg-[#112240]/95 backdrop-blur-md p-6 rounded-lg shadow-2xl text-gray-300 text-sm md:text-base leading-relaxed mb-6 border border-purple-500/20">
                                            {project.description}
                                        </div>

                                        {/* Technologies */}
                                        <ul className={`flex flex-wrap gap-3 text-gray-400 font-mono text-xs mb-6 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                                            {project.technologies.map((tech) => (
                                                <li key={tech} className="flex items-center gap-1.5">
                                                    <span className="text-purple-400">{getTechIcon(tech)}</span>
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Links */}
                                        <div className={`flex items-center gap-5 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                                            {project.repoLink && (
                                                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition-colors text-xl">
                                                    <FaGithub />
                                                </a>
                                            )}
                                            {project.liveLink && (
                                                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 transition-colors text-xl">
                                                    <FaExternalLinkAlt />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Projects;
