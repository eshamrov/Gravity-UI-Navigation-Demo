import {Icon, Flex} from '@gravity-ui/uikit';
import {FooterItem} from '@gravity-ui/navigation';
import {Wrench} from '@gravity-ui/icons';

import block from 'bem-cn-lite';

import './TechnicalWorkItem.scss';

const b = block('technical-work-item');

const icon = (
    <Flex alignItems="center" justifyContent="center" className={b({theme: 'warn'})}>
        <Icon data={Wrench} className={b('icon', {theme: 'warn'})} />
    </Flex>
);

export const TechnicalWorkItem: React.FC = () => {
    return (
        <FooterItem
            compact={true}
            item={{
                id: 'service-status',
                tooltipText: 'Major maintenance (Now)',
                title: 'Major maintenance (Now)',
                itemWrapper: ({title}, makeItem) => makeItem({icon, title}),
            }}
            enableTooltip={false}
        />
    );
};
