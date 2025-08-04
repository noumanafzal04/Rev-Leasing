import React, { createContext, useContext, useState } from 'react';

const PortfolioContext = createContext(undefined); // Context Creation

// Create provider component
export const PortfolioProvider = ({ children }) => {
    const [portfolioToggle, setPortfolioToggle] = useState(true); // default value is true

    return (
        <PortfolioContext.Provider value={{ portfolioToggle, setPortfolioToggle }}>
            {children}
        </PortfolioContext.Provider>
    );
};

// custom hook to use the context safely
export function usePortfolioToggle() {
    const context = useContext(PortfolioContext);
    if (context === undefined) {
        throw new Error('PortfolioContext must be used within a PortfolioProvider');
    }
    return context;
}
