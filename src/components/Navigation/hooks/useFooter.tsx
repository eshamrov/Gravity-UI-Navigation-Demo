import React from 'react';
import {Gear} from '@gravity-ui/icons';
import {FooterItem} from '@gravity-ui/navigation';

import {useThemeSwitcher} from '../../ThemeProvider/ThemeProvider';
import {TechnicalWorkItem} from '../FooterItems/TechnicalWorkItem';
import {SupportItem} from '../FooterItems/SupportItem';
import {useNavigationContext} from '../../NavigationContext/NavigationContext';
import {NavigationPanelItem} from '../../types';

export const useFooter = () => {
    const {toggleTheme, themeIcon} = useThemeSwitcher();
    const {visiblePanelItem, setVisiblePanelItem} = useNavigationContext();

    const toggleSettings = React.useCallback(() => {
        setVisiblePanelItem(visiblePanelItem ? null : NavigationPanelItem.Settings);
    }, [visiblePanelItem]);

    return (
        <div>
            <TechnicalWorkItem />
            <FooterItem
                compact={true}
                item={{
                    id: 'theme',
                    title: 'Switch theme',
                    icon: themeIcon,
                    onItemClick: () => toggleTheme(),
                }}
            />
            <SupportItem />
            <FooterItem
                compact={true} // TODO: use real value
                item={{
                    id: 'settings',
                    title: 'Settings',
                    icon: Gear,
                    current: visiblePanelItem === NavigationPanelItem.Settings,
                    onItemClick: toggleSettings,
                }}
            />
        </div>
    );
};
