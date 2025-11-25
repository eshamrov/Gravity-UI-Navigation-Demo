import React from 'react';
import {CircleQuestion} from '@gravity-ui/icons';
import {FooterItem} from '@gravity-ui/navigation';
import {Dialog, Flex, TextArea, Text} from '@gravity-ui/uikit';
import block from 'bem-cn-lite';

import './SupportItem.scss';

const b = block('support-item');

interface ModalProps {
    open: boolean;
    onClose(): void;
}

const placeholderText = 'Type here...';

const SupportModal = ({open, onClose}: ModalProps) => {
    const [submitted, setSubmitted] = React.useState(false);
    const refTimeoutId = React.useRef<number>();
    const handleSubmit = React.useCallback(() => {
        console.log('submitted');
        setSubmitted(true);
    }, [onClose]);

    const handleClose = React.useCallback(() => {
        if (refTimeoutId.current) {
            clearTimeout(refTimeoutId.current);
            refTimeoutId.current = undefined;
        }
        onClose();
    }, [onClose]);

    React.useEffect(() => {
        if (submitted) {
            refTimeoutId.current = window.setTimeout(() => {
                handleClose();
            }, 2000);
        }
    }, [submitted, onClose]);

    return (
        <Dialog
            className={b()}
            open={open}
            onClose={handleClose}
            onTransitionOutComplete={() => {
                if (submitted) {
                    setSubmitted(false);
                }
            }}
            size="s"
        >
            <Dialog.Header caption="Support" />
            <Dialog.Body>
                <div className={b('form')}>
                    <Flex direction="column" gap={2} spacing={submitted ? {mb: 6} : undefined}>
                        {!submitted && (
                            <React.Fragment>
                                <Text>Enter your question</Text>
                                <TextArea minRows={3} placeholder={placeholderText} />
                            </React.Fragment>
                        )}
                        {submitted && <Text variant="body-3">Your question was sent!</Text>}
                    </Flex>
                </div>
            </Dialog.Body>
            {!submitted && (
                <Dialog.Footer
                    onClickButtonCancel={handleClose}
                    onClickButtonApply={handleSubmit}
                    textButtonApply="Submit"
                    textButtonCancel="Cancel"
                />
            )}
        </Dialog>
    );
};

export const SupportItem: React.FC = () => {
    const [open, setOpen] = React.useState(false);

    const toggleSupportForm = React.useCallback(() => {
        setOpen(!open);
    }, [open]);

    return (
        <React.Fragment>
            <SupportModal open={open} onClose={() => setOpen(false)} />
            <FooterItem
                compact={true} // TODO: use real value
                bringForward
                item={{
                    id: 'support',
                    title: 'Support',
                    icon: CircleQuestion,
                    onItemClick: toggleSupportForm,
                }}
            />
        </React.Fragment>
    );
};
