import React from 'react';
import { Doc, Help, MenuMore } from '@kramaui/icons';
import { Avatar, Icon, NavigationMenu } from '@kramaui/react';

const wrapper = ({ children }) => <a href="https://example.com">{children}</a>;

const actions = ['First action', 'Second action'].map(label => ({
  id: label,
  label,
  onClick: () => {},
}));

const Example = props => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      height: 600,
    }}
  >
    <NavigationMenu {...props}>
      <NavigationMenu.Header>
        <NavigationMenu.Menu
          avatar={<Avatar.Circle />}
          title="Company"
          subtitle="Reseller"
        />
      </NavigationMenu.Header>
      <NavigationMenu.Items>
        <NavigationMenu.ItemsGroup>
          <NavigationMenu.Item
            expanded
            icon={<Icon as={Doc} fill="deep" />}
            label="Subscription"
            tag="new"
            wrapper={wrapper}
          >
            <NavigationMenu.Subitem label="Details" wrapper={wrapper} />
          </NavigationMenu.Item>
          <NavigationMenu.Item
            active
            icon={<Icon as={Doc} fill="deep" />}
            label="Billing"
            wrapper={wrapper}
          />
        </NavigationMenu.ItemsGroup>
        <NavigationMenu.ItemsGroup>
          <NavigationMenu.Item
            icon={<Icon as={Help} fill="deep" />}
            label="Help"
            wrapper={wrapper}
          />
        </NavigationMenu.ItemsGroup>
      </NavigationMenu.Items>
      <NavigationMenu.Footer>
        <NavigationMenu.Switcher
          actions={actions}
          avatar={<Avatar.Circle />}
          title="User"
          subtitle="Admin, Supervisor"
        />
      </NavigationMenu.Footer>
    </NavigationMenu>
    <NavigationMenu.BottomItems>
      <NavigationMenu.BottomItem
        active
        icon={Doc}
        label="Billing"
        wrapper={wrapper}
      />
      <NavigationMenu.BottomItem
        icon={MenuMore}
        label="More"
        wrapper={wrapper}
      />
    </NavigationMenu.BottomItems>
  </div>
);

export const Desktop = () => <Example />;

export const SwitcherOpen = () => <Example />;
SwitcherOpen.click = '[aria-haspopup=menu]';

export const Mobile = () => <Example />;
Mobile.mobile = true;

export const MobileOpen = () => <Example openOnMobile />;
MobileOpen.mobile = true;
