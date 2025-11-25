import React from 'react';
import {DrawerItemProps} from '@gravity-ui/navigation';

import {Settings} from '../../../components/Settings/Settings';
import {useNavigationContext} from '../../../components/NavigationContext/NavigationContext';
import {NavigationPanelItem} from '../../types';

export const usePanelItems = (): DrawerItemProps[] => {
    const {visiblePanelItem} = useNavigationContext();

    return React.useMemo(
        () => [
            {
                id: 'settings',
                visible: visiblePanelItem === NavigationPanelItem.Settings,
                content: <Settings />,
            },
        ],
        [visiblePanelItem],
    );
};
