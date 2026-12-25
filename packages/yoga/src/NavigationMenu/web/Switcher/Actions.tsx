import React from 'react';
import { MenuMore } from '@kramaui/icons';
import styled, { css } from 'styled-components';

import Icon from '../../../Icon';
import Menu from '../../../Menu';

const StyledAction = styled.div<React.PropsWithChildren>`
  ${({
    theme: {
      yoga: {
        components: {
          navigationmenu: { backgroundColor, border, height, width, icon },
        },
      },
    },
  }) =>
    css`
      transition: background-color 300ms ease-in-out;

      display: flex;
      align-items: center;
      justify-content: center;
      width: ${width.xxlarge}px;
      height: ${height.xxlarge}px;
      border-radius: ${border.radius.action}px;

      svg {
        fill: ${icon.fill.actions};
      }

      :hover,
      &:focus {
        cursor: pointer;
        background-color: ${backgroundColor.hover};
      }
    `}
`;

type SwitcherActionsProps = {
  id: string;
  label: string;
  onClick: () => void;
};

export type ActionsProps = {
  actions?: SwitcherActionsProps[];
  sideOffset?: number;
  zIndex?: number;
};

function Actions({ actions, sideOffset, zIndex }: ActionsProps) {
  if (!actions?.length) {
    return null;
  }

  return (
    <Menu onMouseHover={false}>
      <Menu.Action>
        <StyledAction>
          <Icon as={MenuMore} size="medium" />
        </StyledAction>
      </Menu.Action>

      <Menu.List side="right" sideOffset={sideOffset} zIndex={`${zIndex ?? 2}`}>
        {actions.map(({ id, label, onClick }) => (
          <Menu.Item key={id} onClick={onClick}>
            {label}
          </Menu.Item>
        ))}
      </Menu.List>
    </Menu>
  );
}

export default Actions;
