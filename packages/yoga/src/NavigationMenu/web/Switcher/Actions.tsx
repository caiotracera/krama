import React from 'react';
import { MenuMore } from '@gympass/yoga-icons';
import styled, { css } from 'styled-components';

import Icon from '../../../Icon';
import Menu from '../../../Menu/web/Menu';
import MenuAction from '../../../Menu/web/MenuAction';
import MenuItem from '../../../Menu/web/MenuItem';
import MenuList from '../../../Menu/web/MenuList';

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
      <MenuAction>
        <StyledAction>
          <Icon as={MenuMore} size="medium" />
        </StyledAction>
      </MenuAction>

      {/* ponytail: MenuList is untyped JS (props inferred as {}); type it with JSDoc/TS when Menu migrates. */}
      {/* @ts-expect-error -- see note above */}
      <MenuList side="right" sideOffset={sideOffset} zIndex={`${zIndex ?? 2}`}>
        {actions.map(({ id, label, onClick }) => (
          <MenuItem key={id} onClick={onClick}>
            {label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
}

export default Actions;
