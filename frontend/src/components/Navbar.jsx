import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/projects', label: 'Projects' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <nav className="bg-[#050011]/80 backdrop-blur-xl sticky top-0 z-50 border-b border-purple-900/30 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-purple-400 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-tight hover:opacity-80 transition-opacity">
                            Portfolio
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="relative px-4 py-2 text-gray-300 font-medium text-sm rounded-full hover:text-white hover:bg-purple-500/10 transition-all duration-300"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {user && (
                                <>
                                    <Link
                                        to="/dashboard"
                                        className="px-4 py-2 text-purple-400 font-semibold text-sm rounded-full bg-purple-900/20 hover:bg-purple-900/40 transition-all duration-300"
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={logout}
                                        className="px-4 py-2 text-white font-semibold text-sm rounded-full bg-gradient-to-r from-red-600 to-pink-600 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300"
                                    >
                                        Logout
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={toggleMenu}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-white hover:bg-purple-900/20 focus:outline-none transition-all duration-300"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <FiX className="block h-6 w-6" /> : <FiMenu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-[#050011]/95 backdrop-blur-xl border-t border-purple-900/30">
                    <div className="px-4 pt-4 pb-6 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="block px-4 py-3 text-gray-300 font-medium rounded-xl hover:text-white hover:bg-purple-500/10 transition-all duration-300"
                                onClick={toggleMenu}
                            >
                                {link.label}
                            </Link>
                        ))}
                        {user && (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="block px-4 py-3 text-purple-400 font-semibold rounded-xl bg-purple-900/20 hover:bg-purple-900/40 transition-all duration-300"
                                    onClick={toggleMenu}
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={() => { logout(); toggleMenu(); }}
                                    className="block w-full text-left px-4 py-3 text-white font-semibold rounded-xl bg-gradient-to-r from-red-600 to-pink-600 hover:shadow-lg transition-all duration-300"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
