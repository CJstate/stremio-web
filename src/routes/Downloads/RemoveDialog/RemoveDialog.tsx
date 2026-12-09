// Copyright (C) 2017-2026 Smart code 203358507

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ModalDialog from 'stremio/components/ModalDialog';
import ProfileAvatar from '../ProfileAvatar';
import styles from './RemoveDialog.less';

type Props = {
    title: string,
    message: string,
    owners: (UserProfile | undefined)[],
    onConfirm: () => void,
    onClose: () => void,
};

const RemoveDialog = ({ title, message, owners, onConfirm, onClose }: Props) => {
    const { t } = useTranslation();
    const [trigger] = useState(() => document.activeElement);
    const confirmedRef = useRef(false);

    const confirm = useCallback(() => {
        confirmedRef.current = true;
        onConfirm();
    }, [onConfirm]);

    useEffect(() => () => {
        if (!confirmedRef.current && trigger instanceof HTMLElement && trigger.isConnected) {
            trigger.focus();
        }
    }, [trigger]);

    const buttons = useMemo(() => [
        {
            className: styles['cancel-button'],
            label: t('BUTTON_CANCEL'),
            props: { onClick: onClose },
        },
        {
            className: styles['remove-button'],
            label: t('LIBRARY_REMOVE'),
            props: { onClick: confirm },
        },
    ], [confirm, onClose, t]);

    return (
        <ModalDialog className={styles['remove-dialog']} title={title} buttons={buttons} onCloseRequest={onClose}>
            <div className={styles['message']}>
                {
                    owners.length > 0 ?
                        <div className={styles['avatars']}>
                            {owners.map((profile) => (
                                <ProfileAvatar key={profile?._id ?? ''} className={styles['avatar']} profile={profile} />
                            ))}
                        </div>
                        :
                        null
                }
                <div>{message}</div>
            </div>
        </ModalDialog>
    );
};

export default RemoveDialog;
