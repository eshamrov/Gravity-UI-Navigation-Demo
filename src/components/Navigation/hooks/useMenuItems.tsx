import React from 'react';

import {Link, useLocation} from 'react-router-dom';
import {MenuItem} from '@gravity-ui/navigation';
import {Label} from '@gravity-ui/uikit';
import {
    Binoculars,
    Book,
    BookOpen,
    CrownDiamond,
    DisplayPulse,
    Envelope,
    TagRuble,
    LayoutRows3,
    ListUl,
    Persons,
} from '@gravity-ui/icons';
import block from 'bem-cn-lite';

function renderBalance() {
    return (
        <Label>
            <span className="navigation__item-balance">10 278 ₽</span>
        </Label>
    );
}

const b = block('navigation');

const itemWrapper: MenuItem['itemWrapper'] = (params, makeItem, {item}) => {
    if (!item.link) return makeItem(params);
    return (
        <Link to={item.link} className={b('link', {'menu-item': true})}>
            {makeItem(params)}
        </Link>
    );
};

const DEFAULT_MENU_ITEMS = [
    {id: 'overview', icon: ListUl, title: 'Overview', link: '/', category: 'Services'},
    {
        id: 'monitoring',
        icon: DisplayPulse,
        title: 'Monitoring',
        link: '/monitoring',
        category: 'Services',
    },
    {
        id: 'operations',
        pinned: true,
        icon: LayoutRows3,
        title: 'Operations',
        link: '/operations',
        category: 'Services',
    },
    {id: 'logs', icon: Binoculars, title: 'Logs', link: '/logs', category: 'Services'},

    // 2 step of prez
    {id: 'divider', type: 'divider', title: ''},
    {id: 'docs', icon: Book, title: 'Documentation', link: '/documentation'},
    {id: 'roles', icon: Persons, title: 'Roles', link: '/roles'},
    {id: 'divider', type: 'divider', title: ''},
    {id: 'billing', icon: TagRuble, title: 'Billing', rightAdornment: renderBalance()},
    {
        id: 'example',
        icon: CrownDiamond,
        title: 'Example of long menu item title',
        link: '/example',
    },
    {id: 'library', icon: BookOpen, title: 'Library', link: '/library'},
    {id: 'send-action', icon: Envelope, type: 'action', title: 'Send request'},
].map((item) => ({...item, itemWrapper})) as MenuItem[];

export const useMenuItems = () => {
    const location = useLocation();

    const [menuItems, setMenuItems] = React.useState(DEFAULT_MENU_ITEMS);

    const currentMenuItems = menuItems.map<MenuItem>((item, index) => {
        if ('type' in item || index > 5) {
            return item;
        }
        console.log(
            `path=${location.pathname}, title=${item.title}, link=${item.link}, current=${
                (item.link || '') === location.pathname
            }`,
        );
        return {
            ...item,
            current: (item.link || '') === location.pathname,
        };
    });

    return {defaultMenuItems: DEFAULT_MENU_ITEMS, menuItems: currentMenuItems, setMenuItems};
};
