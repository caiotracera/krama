import React from 'react';

import * as Styles from './styles';

type ItemProps = {
  active?: boolean;
  children?: React.ReactNode;
  expanded?: boolean;
  icon?: React.ReactElement;
  label: string;
  responsive?: boolean;
  tag?: string;
  wrapper: React.ComponentType<{ children: React.ReactNode }>;
};

const Item = ({
  active = false,
  children,
  expanded = false,
  icon: Icon,
  label,
  responsive = true,
  tag,
  wrapper: Wrapper,
}: ItemProps) => {
  return (
    <>
      <Styles.StyledItem isActive={active} isResponsive={responsive}>
        <Wrapper>
          <Styles.StyledTextContainer>
            {Icon}

            <Styles.StyledText>{label}</Styles.StyledText>

            {tag && <Styles.StyledTag>{tag}</Styles.StyledTag>}
          </Styles.StyledTextContainer>
        </Wrapper>
      </Styles.StyledItem>
      {expanded && children}
    </>
  );
};

export default Item;
