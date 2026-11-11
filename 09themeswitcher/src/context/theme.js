import { createContext, useContext } from "react"

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => { },
    lightTheme: () => { },
})


export const ThemeProvider = ThemeContext.Provider    //Provider wrap it

export default function useTheme(){
    return useContext(ThemeContext);
}