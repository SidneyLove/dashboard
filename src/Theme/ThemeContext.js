import React, {useEffect, useState} from "react";

export const ThemeContext = React.createContext();

export const ThemeProvider = ({children}) => {
    const [theme, setTheme] = useState(()=> {
        const storedTheme = localStorage.getItem('theme');
        return storedTheme ? storedTheme : "dark";
    });

    useEffect(()=> {
        localStorage.setItem('theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}