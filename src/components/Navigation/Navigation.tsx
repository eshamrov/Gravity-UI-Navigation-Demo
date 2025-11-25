import React from 'react';
import {AsideHeader} from '@gravity-ui/navigation';
import block from 'bem-cn-lite';

import {useFooter, usePanelItems, useMenuItems, useSubheaderItems} from './hooks';

import {openModalSubscriber} from './helpers';

import GravityLogo from '../../assets/gravity-logo.svg?raw';

import './Navigation.scss';

const b = block('navigation');

export const Navigation: React.FC<React.PropsWithChildren> = ({children}) => {
    const [compact, setCompact] = React.useState(false);
    const subheaderItems = useSubheaderItems();
    const {defaultMenuItems, menuItems, setMenuItems} = useMenuItems();
    const footer = useFooter();
    const panelItems = usePanelItems();

    return (
        <AsideHeader
            className={b()}
            logo={{
                icon: GravityLogo,
                iconSize: 30,
                text: 'Gravity App',
                href: '#',
            }}
            subheaderItems={subheaderItems}
            menuItems={menuItems}
            compact={compact}
            onChangeCompact={setCompact}
            renderContent={() => children}
            renderFooter={() => footer}
            panelItems={panelItems}
            multipleTooltip={true}
            // All pages
            defaultMenuItems={defaultMenuItems}
            editMenuProps={{enableSorting: true}}
            onMenuItemsChanged={setMenuItems}
            // Bring forward
            openModalSubscriber={openModalSubscriber}
            topAlert={{
                message: 'Maintenance is scheduled for 03.05.2025, at 05:23',
                align: 'center',
                actions: [{text: 'Shift'}],
                closable: true,
                dense: true,
            }}
        />
    );
};
