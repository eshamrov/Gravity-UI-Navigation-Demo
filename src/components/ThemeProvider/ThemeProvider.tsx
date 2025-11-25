import React from 'react';

import {ThemeProvider as UIKitThemeProvider} from '@gravity-ui/uikit';
import type {IconProps} from '@gravity-ui/uikit';
import {Moon, Sun} from '@gravity-ui/icons';

export const DARK_THEME = 'dark';
export const LIGHT_THEME = 'light';

export type ToggleTheme = (theme?: string) => void;

interface ThemeSwitcherContextProps {
    theme: string;
    themeIcon: IconProps['data'];
    toggleTheme: ToggleTheme;
}

export const ThemeSwitcherContext = React.createContext<ThemeSwitcherContextProps>({
    theme: DARK_THEME,
    themeIcon: Sun,
    toggleTheme: () => {},
});

export function ThemeProvider({children}: React.PropsWithChildren<{}>) {
    const [switcherTheme, setSwitcherTheme] = React.useState<string>(DARK_THEME);

    const themeIcon = React.useMemo(
        () => (switcherTheme === DARK_THEME ? Sun : Moon),
        [switcherTheme],
    );

    const toggleTheme: ToggleTheme = React.useCallback((theme) => {
        if (theme && theme !== LIGHT_THEME && theme !== DARK_THEME) {
            return;
        }

        setSwitcherTheme((prevTheme) => (prevTheme === LIGHT_THEME ? DARK_THEME : LIGHT_THEME));
    }, []);

    const contextValue = React.useMemo(
        () => ({
            theme: switcherTheme,
            themeIcon,
            toggleTheme,
        }),
        [switcherTheme, toggleTheme],
    );

    return (
        <UIKitThemeProvider theme={switcherTheme}>
            <ThemeSwitcherContext.Provider value={contextValue}>
                {children}
            </ThemeSwitcherContext.Provider>
        </UIKitThemeProvider>
    );
}

export function useThemeSwitcher() {
    return React.useContext(ThemeSwitcherContext);
}
