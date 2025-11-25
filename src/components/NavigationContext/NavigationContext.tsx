import React from 'react';

import {NavigationPanelItem} from '../types';

interface ContextType {
    visiblePanelItem: NavigationPanelItem | null;
    setVisiblePanelItem: (item: NavigationPanelItem | null) => void;
}

export const NavigationContext = React.createContext<ContextType>({
    visiblePanelItem: null,
    setVisiblePanelItem: () => {},
});
NavigationContext.displayName = 'NavigationContext';

interface ContextProviderProps extends React.PropsWithChildren {}
export const NavigationContextProvider = ({children}: ContextProviderProps) => {
    const [visiblePanelItem, setVisiblePanelItem] = React.useState<NavigationPanelItem | null>(
        null,
    );
    const value = React.useMemo(
        () => ({visiblePanelItem, setVisiblePanelItem}),
        [visiblePanelItem],
    );

    return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
};

export const useNavigationContext = (): ContextType => {
    const contextValue = React.useContext(NavigationContext);

    return contextValue;
};
