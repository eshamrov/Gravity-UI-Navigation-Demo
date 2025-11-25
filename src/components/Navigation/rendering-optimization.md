https://gravity-ui.com/components/navigation/aside-header#rendering-optimization

```ts
import {PageLayout} from '../components/PageLayout/PageLayout';
import {PageLayoutAside} from '../components/PageLayout/PageLayoutAside';

const AdvancedAsideHeader: StoryFn = ({initialCompact, content,menuItems, initialCompact, subheaderItemsCount}) => {
    const [compact, setCompact] = React.useState(initialCompact);
    const dataLoading = ...; // request data for navigation

    return (
        <PageLayout compact={compact}>
            {dataLoading
                ? <AsideFallback headerDecoration subheaderItemsCount={subheaderItemsCount} />
                : <PageLayoutAside
                    headerDecoration
                    menuItems={menuItems}
                    logo={{
                        text: 'Service',
                        icon: logo,
                        href: '#',
                        onClick: () => alert('click on logo'),
                        'aria-label': 'Service',
                    }}
                    onChangeCompact={setCompact}
                    qa={'pl-aside'}
                    {...args}
                />
            }
            <PageLayout.Content>{content}</PageLayout.Content>
        </PageLayout>
    );
};
```

https://github.com/gravity-ui/navigation/blob/main/src/components/AsideHeader/__stories__/AsideHeader.stories.tsx#L103-L126
