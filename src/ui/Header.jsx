import React, {useEffect, useRef, useState} from 'react';
import {useNavigate} from "react-router";
import {HiChevronDown, HiChevronLeft, HiMiniChevronRight} from "react-icons/hi2";
import {RxHamburgerMenu} from "react-icons/rx";

import {usePortfolioToggle} from "../context/PortfolioContext.jsx";

import notification from '../assets/icons/bell.svg';
import searchIcon from '../assets/icons/search.svg';

// searchData.js
const searchItems = [
    {name: "Sample Luxury Residences", path: "/home"},
    {name: "Rev Leasing Score", path: "/home#rev_leasing_score"},
    {name: "3P’s Component Scores", path: "/home#3P_component_scores"},
    {name: "Key Performance Indicators", path: "/home#key_performance_indicators"},
    {name: "People Score Of Portfolio", path: "/people"},
    {name: "People Total Aggregated Score", path: "/people#people_total_aggregated_score"},
    {name: "Component Performance & Breakdown", path: "/people#component_performance_breakdown"},
    {name: "Process Efficiency", path: "/process-efficiency"},
    {name: "Team Conversion Efficiency", path: "/process-efficiency#team_conversion_efficiency"},
    {name: "Lead Opportunity Funnel", path: "/process-efficiency#lead_opportunity_funnel"},
    {name: "Key Insights", path: "/process-efficiency#key_insights"},
    {name: "Overview Of Product", path: "/product"},
    {name: "Product Scores", path: "/product#product_scores"},
    {name: "Product Performance & Breakdown", path: "/product#product_performance_breakdown"},
];

export default function Header({onMenuClick}) {
    const {portfolioToggle: toggle, setPortfolioToggle: setToggle} = usePortfolioToggle();
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [results, setResults] = useState([]);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const resultsRef = useRef(null);

    const [showDropdown, setShowDropdown] = useState(false);
    const [selection, setSelection] = useState('Portfolio');
    const dropdownRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearch(query);
        if (query.length > 1) {
            const filtered = searchItems.filter((item) =>
                item.name.toLowerCase().includes(query.toLowerCase())
            );
            setResults(filtered);
            setHighlightedIndex(0);
        } else {
            setResults([]);
            setHighlightedIndex(-1);
        }
    };

    const handleKeyDown = (e) => {
        if (results.length === 0) return;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setHighlightedIndex((prev) => (prev + 1) % results.length);
                break;
            case "ArrowUp":
                e.preventDefault();
                setHighlightedIndex((prev) =>
                    prev === 0 ? results.length - 1 : prev - 1
                );
                break;
            case "Enter":
                e.preventDefault();
                if (highlightedIndex >= 0) {
                    navigate(results[highlightedIndex].path);
                    setSearch("");
                    setResults([]);
                    setHighlightedIndex(-1);
                }
                break;
            default:
                break;
        }
    };

    const handleSelect = (item) => {
        navigate(item.path);
        setSearch("");
        setResults([]);
        setHighlightedIndex(-1);
    };

    return (
        <div
            className='px-3 py-3 bg-white-smoke shadow-header flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:px-4 xl:gap-4'>
            <div className='flex gap-0 flex-col md:flex-row md:gap-3'>
                {/* Mobile menu button */}
                <div className='flex items-center gap-2 mb-4 md:mb-0 lg:hidden'>
                    <button onClick={onMenuClick} aria-label='Open sidebar'
                            className='cursor-pointer'>
                        <RxHamburgerMenu size={22}/>
                    </button>
                </div>

                <div className='flex flex-col gap-2 xs:flex-row md:w-auto xl:gap-4'>

                    <div className='relative' ref={dropdownRef}>
                        <button
                            onClick={() => setShowDropdown(prev => !prev)}
                            className='px-3 py-2 rounded-lg cursor-pointer text-xs font-normal border border-licorice/30 flex items-center justify-between gap-3 w-full xs:text-sm md:w-auto'
                        >
                            {selection}
                            <HiChevronDown/>
                        </button>

                        {showDropdown && (
                            <div
                                className="absolute z-10 mt-1 bg-white border border-licorice/20 rounded-lg shadow-md min-w-[150px]">
                                {/* Main options */}
                                <div
                                    onClick={() => {
                                        setSelection('Property');
                                        setShowDropdown(false);
                                        setToggle(false);
                                        navigate('/home');
                                    }}
                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm rounded-t-lg"
                                >
                                    Property
                                </div>

                                <div onClick={() => {
                                    setSelection('Portfolio');
                                    setShowDropdown(false);
                                    setToggle(true);
                                    navigate('/home');
                                }}
                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-b-lg text-sm flex justify-between items-center"
                                >
                                    Portfolio
                                </div>
                            </div>
                        )}
                    </div>

                    {selection === 'Property' && (
                        <button
                            className='px-3 py-2 rounded-lg cursor-pointer text-xs font-normal border border-licorice/30 flex items-center justify-between gap-3 w-full xs:text-sm md:w-auto'
                        >
                            Sample Luxury Residences
                            <HiChevronDown/>
                        </button>
                    )}
                </div>
            </div>
            {/* Right: Search bar and notification icon */}
            <div className='flex items-center gap-2 w-full md:w-auto'>
                <div className="relative w-full md:w-auto">
                    <div
                        className="border border-licorice/30 rounded-lg flex items-center justify-between px-3 py-2 gap-2 flex-1">
                        <label><img src={searchIcon} alt="search"/></label>
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={handleSearch}
                            onKeyDown={handleKeyDown}
                            className="w-full font-normal text-xs xs:text-sm xl:w-md focus:outline-none focus:shadow-outline"
                        />
                    </div>
                    {results.length > 0 && (
                        <ul
                            ref={resultsRef}
                            className="absolute z-50 bg-white border mt-1 rounded w-full max-h-60 overflow-auto text-xs shadow"
                        >
                            {results.map((item, i) => (
                                <li
                                    key={i}
                                    onClick={() => handleSelect(item)}
                                    className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                                        i === highlightedIndex ? "bg-gray-200" : ""
                                    }`}
                                >
                                    {item.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <button className='cursor-pointer'>
                    <img src={notification} alt='notification' className='w-8 xs:w-10'/>
                </button>
            </div>
        </div>
    )
}
