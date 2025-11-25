import React from 'react';
import {Outlet} from 'react-router-dom';
import block from 'bem-cn-lite';
import {Button, Icon} from '@gravity-ui/uikit';

import {useThemeSwitcher, DARK_THEME} from './../ThemeProvider/ThemeProvider';
import {Navigation} from '../Navigation/Navigation';

import './Wrapper.scss';

const b = block('wrapper');

export type AppProps = {};

export const Wrapper: React.FC<AppProps> = () => {
    const {toggleTheme, theme, themeIcon} = useThemeSwitcher();

    return (
        <Navigation>
            <div className={b()}>
                <div className={b('theme-button')}>
                    <Button size="l" view="outlined" onClick={() => toggleTheme()}>
                        <Icon data={themeIcon} />
                    </Button>
                </div>
                <div className={b('layout')}>
                    <div className={b('header')}>
                        <div className={b('logo')}>
                            <div className={b('gravity-logo', {dark: theme === DARK_THEME})} />
                            <div className={b('vite-logo')} />
                        </div>
                    </div>
                    <div className={b('content')}>
                        <Outlet />
                    </div>
                </div>
            </div>
        </Navigation>
    );
};
