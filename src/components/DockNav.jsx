import React, { useState, useRef, useCallback, useEffect } from 'react';

const navItems = [
    {
        id: 'home',
        label: 'Home',
        href: '#home',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
        ),
    },
    {
        id: 'about',
        label: 'About',
        href: '#about',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
        ),
    },
    {
        id: 'skills',
        label: 'Skills',
        href: '#skills',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.25 3.08a.75.75 0 01-1.12-.66V5.94a.75.75 0 01.37-.65l5.25-3.08a.75.75 0 01.75 0l5.25 3.08a.75.75 0 01.37.65v11.65a.75.75 0 01-1.12.66l-5.25-3.08a.75.75 0 00-.75 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9" />
            </svg>
        ),
    },
    {
        id: 'projects',
        label: 'Projects',
        href: '#projects',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
        ),
    },
    {
        id: 'experience',
        label: 'Experience',
        href: '#experience',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
        ),
    },
    {
        id: 'contact',
        label: 'Contact',
        href: '#contact',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
        ),
    },
];

const BASE_SIZE = 52;       // px — resting icon size
const MAX_SIZE = 92;        // px — max magnified size
const MAGNIFICATION_RANGE = 145; // px — distance within which magnification applies

const DockNav = () => {
    const dockRef = useRef(null);
    const [mouseY, setMouseY] = useState(null);
    const [activeSection, setActiveSection] = useState('home');
    const [hoveredItem, setHoveredItem] = useState(null);
    const itemRefs = useRef([]);

    // Track which section is in view
    useEffect(() => {
        const sectionIds = navItems.map(item => item.id);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.3 }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    // Calculate magnified size based on distance from cursor
    const getScale = useCallback((index) => {
        if (mouseY === null || !itemRefs.current[index]) return 1;

        const itemRect = itemRefs.current[index].getBoundingClientRect();
        const itemCenterY = itemRect.top + itemRect.height / 2;
        const distance = Math.abs(mouseY - itemCenterY);

        if (distance > MAGNIFICATION_RANGE) return 1;

        // Cosine-based easing for smooth magnification falloff (like macOS)
        const scale = 1 + ((MAX_SIZE - BASE_SIZE) / BASE_SIZE) *
            Math.cos((distance / MAGNIFICATION_RANGE) * (Math.PI / 2));

        return Math.max(1, Math.min(scale, MAX_SIZE / BASE_SIZE));
    }, [mouseY]);

    const handleMouseMove = useCallback((e) => {
        setMouseY(e.clientY);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setMouseY(null);
    }, []);

    const handleClick = (e, href) => {
        e.preventDefault();
        const targetId = href.replace('#', '');
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div
            ref={dockRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="fixed left-4 top-1/2 -translate-y-1/2 z-[100] flex flex-col items-center"
            style={{ perspective: '800px' }}
        >
            {/* Dock container — dark glassmorphic pill for high contrast on all backdrops */}
            <div
                className="relative flex flex-col items-center gap-1.5 px-2.5 py-3.5 rounded-[28px]"
                style={{
                    background: 'rgba(15, 15, 15, 0.85)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                }}
            >
                {navItems.map((item, index) => {
                    let scale = getScale(index);
                    const isActive = activeSection === item.id;
                    const isHovered = hoveredItem === item.id;

                    // Boost the magnification size of the active/selected icon by another 15%
                    if (isActive) {
                        scale = scale * 1.15;
                    }

                    return (
                        <div
                            key={item.id}
                            className="relative flex items-center"
                            ref={(el) => (itemRefs.current[index] = el)}
                        >
                            {/* Tooltip label — appears on hover */}
                            <div
                                className="absolute left-full ml-3 whitespace-nowrap pointer-events-none transition-all duration-200"
                                style={{
                                    opacity: isHovered ? 1 : 0,
                                    transform: isHovered ? 'translateX(0) scale(1)' : 'translateX(-8px) scale(0.9)',
                                }}
                            >
                                <span
                                    className="px-3 py-1.5 rounded-lg text-xs font-bold text-white tracking-wide"
                                    style={{
                                        background: 'rgba(0, 0, 0, 0.85)',
                                        backdropFilter: 'blur(12px)',
                                        WebkitBackdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(255, 255, 255, 0.15)',
                                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
                                    }}
                                >
                                    {item.label}
                                </span>
                            </div>

                            {/* Icon button */}
                            <a
                                href={item.href}
                                onClick={(e) => handleClick(e, item.href)}
                                onMouseEnter={() => setHoveredItem(item.id)}
                                onMouseLeave={() => setHoveredItem(null)}
                                className="flex items-center justify-center transition-colors duration-200"
                                style={{
                                    width: `${BASE_SIZE * scale}px`,
                                    height: `${BASE_SIZE * scale}px`,
                                    borderRadius: `${12 * scale}px`,
                                    background: isActive
                                        ? 'rgba(255, 42, 42, 0.45)'
                                        : 'rgba(255, 255, 255, 0.08)',
                                    border: isActive
                                        ? '1.5px solid rgba(255, 80, 80, 0.9)'
                                        : '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: isActive
                                        ? '0 0 20px rgba(255, 42, 42, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                                        : 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                                    transition: mouseY !== null
                                        ? 'width 0.15s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.15s cubic-bezier(0.34, 1.56, 0.64, 1), border-radius 0.15s ease, background 0.2s, border 0.2s, box-shadow 0.2s'
                                        : 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                }}
                                aria-label={item.label}
                                title={item.label}
                            >
                                <div
                                    className={`transition-colors duration-200 ${isActive ? 'text-white' : 'text-white/60 hover:text-white'
                                        }`}
                                    style={{
                                        transform: `scale(${scale})`,
                                        transition: mouseY !== null
                                            ? 'transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)'
                                            : 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                    }}
                                >
                                    {item.icon}
                                </div>
                            </a>

                            {/* Active indicator dot */}
                            {isActive && (
                                <div
                                    className="absolute -right-1 w-1.5 h-1.5 rounded-full bg-[#ff2a2a]"
                                    style={{
                                        boxShadow: '0 0 8px rgba(255, 42, 42, 0.8)',
                                    }}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DockNav;
