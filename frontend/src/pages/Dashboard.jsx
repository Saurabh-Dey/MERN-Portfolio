import { useState } from 'react';
import { motion } from 'framer-motion';
import ManageProjects from '../components/ManageProjects';
import ManageEducation from '../components/ManageEducation';
import ManageWorkExperience from '../components/ManageWorkExperience';
import ManagePersonalInfo from '../components/ManagePersonalInfo';
import ManageTechnologies from '../components/ManageTechnologies';
import ManageSettings from '../components/ManageSettings';
import ManageTheme from '../components/ManageTheme';
import { FiLayout, FiBook, FiUser, FiCode, FiBriefcase, FiSettings, FiMonitor } from 'react-icons/fi';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('projects');

    const tabs = [
        { id: 'projects', label: 'Projects', icon: FiLayout },
        { id: 'education', label: 'Education', icon: FiBook },
        { id: 'experience', label: 'Work Experience', icon: FiBriefcase },
        { id: 'technologies', label: 'Technologies', icon: FiCode },
        { id: 'info', label: 'Personal Info', icon: FiUser },
        { id: 'settings', label: 'Settings', icon: FiSettings },
        { id: 'theme', label: 'Theme', icon: FiMonitor },
    ];

    return (
        <div className="min-h-screen bg-[#050011] text-white overflow-hidden relative">
            
            {/* Background Gradient Spotlights - Same as Home */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/30 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 right-0 w-80 h-80 bg-indigo-900/25 rounded-full blur-[100px] pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
                
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-10"
                >
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-400 bg-clip-text text-transparent">
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-400 mt-2 text-lg">Manage your portfolio content</p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* Sidebar */}
                    <motion.aside
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="w-full lg:w-72 bg-[#0d0d1a]/80 backdrop-blur-xl rounded-2xl shadow-2xl p-6 h-fit border border-purple-500/20"
                    >
                        <h2 className="text-xl font-bold mb-6 px-2 text-white flex items-center gap-2">
                            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
                            Navigation
                        </h2>
                        <nav className="space-y-2">
                            {tabs.map((tab, index) => {
                                const Icon = tab.icon;
                                return (
                                    <motion.button
                                        key={tab.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + index * 0.05 }}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-medium transition-all duration-300 ${activeTab === tab.id
                                            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30 scale-[1.02]'
                                            : 'text-gray-400 hover:bg-purple-500/10 hover:text-purple-300 border border-transparent hover:border-purple-500/20'
                                            }`}
                                    >
                                        <Icon size={18} className={activeTab === tab.id ? 'text-white' : ''} />
                                        {tab.label}
                                    </motion.button>
                                );
                            })}
                        </nav>
                        
                        {/* Decorative Element */}
                        <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border border-purple-500/20">
                            <p className="text-xs text-gray-400 text-center">Portfolio Admin v1.0</p>
                        </div>
                    </motion.aside>

                    {/* Main Content */}
                    <motion.main
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex-1 bg-[#0d0d1a]/60 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-purple-500/20 min-h-[600px]"
                    >
                        {/* Content Header */}
                        <div className="mb-8 pb-4 border-b border-purple-500/20">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                {tabs.find(t => t.id === activeTab)?.icon && (
                                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                                        {(() => {
                                            const CurrentIcon = tabs.find(t => t.id === activeTab)?.icon;
                                            return CurrentIcon ? <CurrentIcon size={20} /> : null;
                                        })()}
                                    </span>
                                )}
                                {tabs.find(t => t.id === activeTab)?.label}
                            </h2>
                        </div>
                        
                        {/* Tab Content */}
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {activeTab === 'projects' && <ManageProjects />}
                            {activeTab === 'education' && <ManageEducation />}
                            {activeTab === 'experience' && <ManageWorkExperience />}
                            {activeTab === 'technologies' && <ManageTechnologies />}
                            {activeTab === 'info' && <ManagePersonalInfo />}
                            {activeTab === 'settings' && <ManageSettings />}
                            {activeTab === 'theme' && <ManageTheme />}
                        </motion.div>
                    </motion.main>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
