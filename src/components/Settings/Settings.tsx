import React from 'react';
import {Settings as BaseSettings} from '@gravity-ui/navigation';
import {Radio, SegmentedRadioGroup} from '@gravity-ui/uikit';

enum Lang {
    Ru = 'ru',
    En = 'en',
}

interface SettingsProps {}

const {Group, Page, Section, Item} = BaseSettings;

// TODO добавить сценарий с ссылками
export const Settings: React.FC<SettingsProps> = () => {
    const [lang, setLang] = React.useState(Lang.En);

    return (
        <BaseSettings>
            <Group id="General" groupTitle="General">
                <Page id="appearance" title="Appearance">
                    <Section title="Appearance">
                        <Item title="Interface language">
                            <SegmentedRadioGroup
                                value={lang}
                                onChange={(event) => {
                                    setLang(event.target.value as Lang);
                                }}
                            >
                                <Radio value="ru">{'Русский'}</Radio>
                                <Radio value="en">{'English'}</Radio>
                            </SegmentedRadioGroup>
                        </Item>

                        {/*  добавить тайтлы  */}
                    </Section>
                </Page>
            </Group>
            <Group id="General2" groupTitle="General 2">
                <Page id="appearance" title="Appearance">
                    <Section title="Appearance">
                        <Item title="Interface language">
                            <SegmentedRadioGroup
                                value={lang}
                                onChange={(event) => {
                                    setLang(event.target.value as Lang);
                                }}
                            >
                                <Radio value="ru">{'Русский'}</Radio>
                                <Radio value="en">{'English'}</Radio>
                            </SegmentedRadioGroup>
                        </Item>
                    </Section>
                </Page>
            </Group>
        </BaseSettings>
    );
};
