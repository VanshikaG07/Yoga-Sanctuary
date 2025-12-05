import React, { createContext, useContext } from 'react';
import { poses, classes, trainers, blogPosts } from '../data/yogaData';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const value = {
        poses,
        classes,
        trainers,
        blogPosts
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
