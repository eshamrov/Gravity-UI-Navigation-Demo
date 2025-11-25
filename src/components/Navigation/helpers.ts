import {type OpenModalSubscriber} from '@gravity-ui/navigation';
import {EventBrokerData, eventBroker} from '@gravity-ui/uikit';

export const openModalSubscriber = (callback: OpenModalSubscriber) => {
    // @ts-ignore
    eventBroker.subscribe((data: EventBrokerData<{layers: {type: string}[]}>) => {
        if (data?.eventId === 'layerschange') {
            const openModalCount = data?.meta?.layers?.filter(({type}) => type === 'modal').length;
            callback(openModalCount !== 0);
        }
    });
};
