import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { FaReact, FaNodeJs, FaJs, FaCss3, FaHtml5, FaGitAlt, FaFigma, FaLaptopCode, FaFacebook } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiMongodb, SiAdobeillustrator, SiAdobephotoshop, SiAdobexd, SiNextdotjs } from 'react-icons/si';

const Home = () => {
    const [personalInfo, setPersonalInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch personal info from API
    useEffect(() => {
        const fetchPersonalInfo = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/info');
                const data = await response.json();
                setPersonalInfo(data);
            } catch (error) {
                console.error('Error fetching personal info:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPersonalInfo();
    }, []);

    // Icons for the hanging section
    const techStack = [
        { icon: <FaReact />, color: "text-blue-400", label: "React" },
        { icon: <FaCss3 />, color: "text-blue-500", label: "CSS" },
        { icon: <FaNodeJs />, color: "text-green-500", label: "Node.js" },
        { icon: <FaJs />, color: "text-yellow-400", label: "JS" },
        { icon: <SiTypescript />, color: "text-blue-600", label: "TS" },
    ];
    
    // Bottom icons (hanging lower row)
    const techStackLower = [
        { icon: <SiNextdotjs />, color: "text-white", label: "Next.js" },
        { icon: <SiMongodb />, color: "text-green-500", label: "MongoDB" },
    ];

    if (loading) {
        return (
             <div className="min-h-screen flex items-center justify-center bg-[#050011]">
                 <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
             </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050011] text-white overflow-hidden relative font-sans selection:bg-purple-500 selection:text-white">
            
            {/* Background Gradient Spotlights */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/30 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-14 relative z-10">
                
                {/* Custom Hero Section (Replaces Top Cards) */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-24 px-4">
                    
                    {/* Left: Profile Image & Arrow */}
                    <div className="relative group">
                        {/* Purple Glow */}
                        <div className="absolute inset-0 bg-purple-600/40 rounded-full blur-3xl transform scale-110 group-hover:scale-125 transition-transform duration-700"></div>
                        
                        <motion.div 
                            initial={{ opacity: 0, x: -20, y: 10 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="absolute -top-20 -left-20 md:-left-32 z-50 hidden md:block"
                        >
                            <svg width="100" height="120" viewBox="0 0 100 60" fill="none" className="opacity-80">
                                <path d="M10 20 C 40 10, 70 20, 90 50" stroke="#a855f7" strokeWidth="2" strokeDasharray="5 5" fill="none" />
                                <path d="M82 42 L 90 50 L 78 54" stroke="#a855f7" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className="text-purple-200 text-2xl font-['Caveat'] absolute top-0 left-0 w-max transform -rotate-12 shadow-black drop-shadow-md z-50">
                                Hello! I Am <span className="text-purple-400 font-bold">{personalInfo?.name || "NA"}</span>
                            </p>
                        </motion.div>

                        {/* Profile Picture Container */}
                        <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl z-10 bg-[#1a1a2e]">
                             {personalInfo?.profileImage ? (
                                <img 
                                    src={personalInfo.profileImage.startsWith('http') 
                                        ? personalInfo.profileImage 
                                        : `http://localhost:5000${personalInfo.profileImage}`
                                    } 
                                    alt="Profile" 
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-800 text-6xl">
                                    👾
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Text Content */}
                    <div className="flex-1 max-w-2xl text-center mt-10 md:mt-0">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="text-gray-400 text-lg mb-2 font-medium">A <span className="text-white border-b border-purple-500">Developer</span> who</p>
                            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 tracking-tight">
                                Judges a book <br />
                                by its <span className="relative inline-block text-purple-400 px-2">
                                    cover...
                                    {/* Oval Scribble */}
                                    <svg className="absolute top-0 left-0 w-full h-full -z-10 transform scale-125" viewBox="0 0 100 40" preserveAspectRatio="none">
                                        <ellipse cx="50" cy="20" rx="48" ry="18" stroke="#7c3aed" strokeWidth="2" fill="none" strokeDasharray="10 5" className="opacity-70" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto font-light">
                                Because if the cover does not impress you what else can?
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Main Hero Text (Secondary) */}
                <div className="text-center mb-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    > 
                        <h2 className="text-3xl md:text-5xl font-medium leading-tight mb-4 text-white">
                           {personalInfo?.title ? ( // Use title from API if available
                                <TypeAnimation
                                    sequence={[
                                        "I'm a Software Engineer.|", // Fallback/Initial text
                                        1000,
                                        personalInfo.title + ".|", // Text from API
                                        2000,
                                        "I'm a Developer.|",
                                        2000
                                    ]}
                                    wrapper="span"
                                    speed={50}
                                    style={{ display: 'inline-block' }}
                                    repeat={Infinity}
                                />
                           ) : (
                                "I'm a Software Engineer.|"
                           )}
                        </h2>

                         <p className="text-xl md:text-2xl text-gray-300 mt-4 mb-2">
                             Currently, I'm a Software Developer at <span className="text-blue-500 font-bold flex items-center justify-center inline-flex gap-2"> Shakambhari Group of Industries</span>,
                         </p>

                         <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed mt-8">
                             {personalInfo?.bio || "A self-taught UI/UX designer, functioning in the industry for 3+ years now. I make meaningful and delightful digital products that create an equilibrium between user needs and business goals."}
                         </p>
                    </motion.div>
                </div>

                {/* Hanging Icons Simulation */}
                <div className="relative h-40 md:h-60 mb-20 flex justify-center perspective-1000">
                     {/* Curved Lines (SVG) */}
                     <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.1)" />
                                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.5)" />
                            </linearGradient>
                        </defs>
                    </svg>

                    <div className="flex justify-center items-start space-x-2 md:space-x-6 relative z-10 translate-y-[-20px]">
                        {techStack.map((tech, index) => (
                            <motion.div
                                key={index}
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 100 }}
                                className="flex flex-col items-center group"
                            >
                                {/* String */}
                                <div className="w-[1px] h-10 md:h-16 bg-gradient-to-b from-transparent to-purple-500/50 mb-[-5px]"></div>
                                {/* Icon Bubble */}
                                <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full bg-[#110c22] border border-purple-500/30 flex items-center justify-center shadow-lg shadow-purple-900/20 group-hover:scale-110 group-hover:border-purple-400 transition-all duration-300 ${tech.color} text-xl md:text-2xl relative z-20`}>
                                    {tech.icon}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Lower 'Hanging' Row (Using absolute positioning for the arc effect) */}
                    <div className="absolute top-24 md:top-32 w-full flex justify-center space-x-8 md:space-x-16 pointer-events-none">
                         {techStackLower.map((tech, index) => (
                            <motion.div
                                key={`lower-${index}`}
                                initial={{ y: -30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.8 + index * 0.1 }}
                                className="flex flex-col items-center pointer-events-auto"
                            >
                                  {/* Longer String for the arc visual */}
                                <div className={`w-[1px] h-12 md:h-20 bg-gradient-to-b from-transparent to-purple-500/30 mb-[-5px] transform origin-top ${
                                    index === 0 ? '-rotate-12' : index === 4 ? 'rotate-12' : 
                                    index === 1 ? '-rotate-6' : index === 3 ? 'rotate-6' : ''
                                }`}></div>
                                
                                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#110c22] border border-gray-700/50 flex items-center justify-center shadow-lg ${tech.color} text-lg md:text-xl group hover:scale-110 transition-transform`}>
                                    {tech.icon}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom Galaxy / Orbit Section */}
                <div className="relative h-[500px] flex items-center justify-center -mt-20 overflow-visible">
                    
                    {/* Central Glowing Core */}
                    <div className="relative z-20">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.6)] relative z-10">
                            {/* Logo / Brand */}
                            <span className="text-4xl text-black font-bold">Z</span>
                        </div>
                        {/* Core Pulse */}
                        <motion.div 
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 bg-purple-500 rounded-full blur-xl -z-10"
                        />
                    </div>

                    {/* Orbit Ring 1 */}
                    <motion.div 
                        className="absolute w-[400px] h-[150px] border border-purple-500/20 rounded-[50%] z-10"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                         <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#1a1a2e] border border-blue-500/50 rounded-full flex items-center justify-center">
                            <FaReact className="text-blue-400 text-xs" />
                         </div>
                         <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-6 h-6 bg-[#1a1a2e] border border-purple-500/50 rounded-full flex items-center justify-center">
                            <FaFigma className="text-purple-400 text-[10px]" />
                         </div>
                    </motion.div>

                    {/* Orbit Ring 2 (Tilted) */}
                    <motion.div 
                        className="absolute w-[500px] h-[180px] border border-blue-500/10 rounded-[50%] z-0"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#1a1a2e] border border-green-500/50 rounded-full flex items-center justify-center">
                             <FaNodeJs className="text-green-500 text-sm" />
                        </div>
                    </motion.div>

                    {/* Orbit Ring 3 */}
                    <motion.div 
                        className="absolute w-[650px] h-[250px] border border-gray-500/10 rounded-[50%] -z-10"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="absolute bottom-10 left-20 w-8 h-8 bg-[#1a1a2e] border border-yellow-500/50 rounded-full flex items-center justify-center">
                             <FaJs className="text-yellow-400 text-xs" />
                        </div>
                    </motion.div>
                </div>
                
            </div>
        </div>
    );
};

export default Home;

