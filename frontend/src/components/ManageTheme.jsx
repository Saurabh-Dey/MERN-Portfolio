import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon, FiMonitor, FiCheck } from 'react-icons/fi';

const ManageTheme = () => {
    const { theme, toggleTheme } = useTheme();

    const themes = [
        { id: 'light', label: 'Light Mode', icon: FiSun },
        { id: 'dark', label: 'Dark Mode', icon: FiMoon },
        { id: 'system', label: 'System Default', icon: FiMonitor },
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                    Theme Settings
                </h2>
            </div>
            
            <div className="max-w-3xl mx-auto">
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 p-8 dark:bg-gray-800/80 dark:border-gray-700">
                    <p className="text-gray-600 mb-6 dark:text-gray-300">
                        Choose how your portfolio looks. You can switch between light mode, dark mode, or sync with your system preferences.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {themes.map((t) => {
                            const Icon = t.icon;
                            const isActive = theme === t.id;
                            return (
                                <button
                                    key={t.id}
                                    onClick={() => toggleTheme(t.id)}
                                    className={`relative flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all duration-300 ${
                                        isActive
                                            ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:border-indigo-500'
                                            : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:border-indigo-500/50 dark:hover:bg-gray-700'
                                    }`}
                                >
                                    {isActive && (
                                        <div className="absolute top-4 right-4 text-indigo-600 dark:text-indigo-400">
                                            <FiCheck size={20} />
                                        </div>
                                    )}
                                    <div className={`p-4 rounded-full ${isActive ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'}`}>
                                        <Icon size={24} />
                                    </div>
                                    <span className={`font-semibold ${isActive ? 'text-indigo-900 dark:text-indigo-100' : 'text-gray-700 dark:text-gray-200'}`}>
                                        {t.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageTheme;
