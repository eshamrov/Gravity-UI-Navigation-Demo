import {AsideHeaderProps} from '@gravity-ui/navigation';
import {Magnifier} from '@gravity-ui/icons';

export const useSubheaderItems = (): AsideHeaderProps['subheaderItems'] => {
    return [
        {
            item: {
                id: 'search',
                title: 'Search',
                icon: Magnifier,
                // onItemClick: () => {
                //     open popup or panel
                // },
            },
            // popupVisible: subheaderPopupVisible,
            // onClosePopup: () => setSubheaderPopupVisible(false),
            // renderPopupContent: () => {
            //     //
            // },
        },
    ];
};
