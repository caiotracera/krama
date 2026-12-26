/**
 * How a TypeScript project uses the components. It is only type-checked: by
 * `yarn typecheck` against the source, and by `yarn typecheck:dist` against
 * the types that npm gets. `src/types.test.jsx` compares each prop.
 */
import React, { useRef, type ComponentProps } from 'react';
import { Doc } from '@kramaui/icons';
import {
  Accordion,
  Avatar,
  Box,
  Button,
  Card,
  Col,
  Container,
  createTheme,
  Dialog,
  Dropdown,
  FontLoader,
  Icon,
  Input,
  List,
  Menu,
  NavigationMenu,
  PlanCard,
  Row,
  Skeleton,
  Slider,
  Snackbar,
  Stepper,
  Tag,
  Text,
  theme,
  ThemeProvider,
} from '@kramaui/react';

const Link = ({ to, children }: { to: string; children?: React.ReactNode }) => (
  <a href={to}>{children}</a>
);

const wrapper = ({ children }: { children?: React.ReactNode }) => (
  <a href="/">{children}</a>
);

export const Valid = () => {
  const button = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);

  return (
    <ThemeProvider theme={createTheme(tokens => ({ ...tokens }))}>
      <FontLoader />
      <Container fluid>
        <Row>
          <Col xxs={12} lg-start={3} hide={['xs']}>
            <Box ref={box} as="section" p="small" display="flex">
              <Text.H1 color="primary">Title</Text.H1>
            </Box>
          </Col>
        </Row>
      </Container>

      <Button
        ref={button}
        icon={Doc}
        small
        onClick={event => event.currentTarget.blur()}
      >
        Text
      </Button>
      <Button.Outline aria-label="Cancel">Cancel</Button.Outline>
      <Button.Link href="/">Home</Button.Link>
      <Button as={Link} to="/">
        Home
      </Button>
      <Button.Icon icon={Doc} />

      <Accordion expanded>
        <Accordion.Summary>Summary</Accordion.Summary>
        <Accordion.Content>Content</Accordion.Content>
      </Accordion>
      <Avatar.Circle src="avatar.png" alt="Avatar" />
      <Card ribbon={{ text: 'New', variant: 'primary' }}>
        <Card.Header>Header</Card.Header>
        <Card.Actions>
          <Button>Go</Button>
        </Card.Actions>
      </Card>
      <PlanCard variant="vibin">
        <PlanCard.Content title="Plan" price="10" />
      </PlanCard>
      <Dialog isOpen onClose={() => undefined}>
        <Dialog.Header>Header</Dialog.Header>
      </Dialog>
      <Dropdown
        options={[{ label: 'One', value: 1 }]}
        onChange={option => option.label?.trim()}
      />
      <Icon as={Doc} size="large" fill="primary" />
      <Input
        ref={input}
        label="Name"
        onChange={event => event.target.value.trim()}
      />
      <Input.Password label="Password" />
      <List divided>
        <List.Item>Item</List.Item>
        <List.LinkItem href="/">Link</List.LinkItem>
      </List>
      <Menu>
        <Menu.Action>
          <Button>Open</Button>
        </Menu.Action>
        <Menu.List zIndex={2}>
          <Menu.Item icon={Doc}>Item</Menu.Item>
        </Menu.List>
      </Menu>
      <NavigationMenu>
        <NavigationMenu.Header>Header</NavigationMenu.Header>
        <NavigationMenu.Items>
          <NavigationMenu.ItemsGroup>
            <NavigationMenu.Item
              icon={<Icon as={Doc} />}
              label="Item"
              wrapper={wrapper}
            />
          </NavigationMenu.ItemsGroup>
        </NavigationMenu.Items>
        <NavigationMenu.Footer>Footer</NavigationMenu.Footer>
      </NavigationMenu>
      <NavigationMenu.BottomItems>
        <NavigationMenu.BottomItem icon={Doc} label="Item" wrapper={wrapper} />
      </NavigationMenu.BottomItems>
      <Skeleton type="text" variant="body1" />
      <Slider values={[1]} onChange={(value: number) => value.toFixed()} />
      <Snackbar open message="Saved" onClose={() => undefined} />
      <Stepper activeStep={0}>
        <Stepper.Step label="First">First</Stepper.Step>
        <Stepper.Step label="Second">Second</Stepper.Step>
      </Stepper>
      <Tag.Informative icon={Doc} className="tag">
        New
      </Tag.Informative>
    </ThemeProvider>
  );
};

export const buttonProps: ComponentProps<typeof Button> = { small: true };

const themeProps = { theme: {} };

export const spacing: number = theme.spacing.small(themeProps);
export const color: string = theme.colors.text.primary(themeProps);

// @ts-expect-error -- unknown token
export const unknownToken = theme.spacing.enormous;

export const Invalid = () => {
  const icon = <Doc />;
  const input = useRef<HTMLInputElement>(null);

  return (
    <>
      {/* @ts-expect-error -- small is a boolean */}
      <Button small="yes">Text</Button>
      {/* @ts-expect-error -- the ref is of a button */}
      <Button ref={input}>Text</Button>
      {/* @ts-expect-error -- unknown prop */}
      <Button colour="red">Text</Button>
      {/* @ts-expect-error -- Link needs `to` */}
      <Button as={Link}>Text</Button>
      {/* @ts-expect-error -- unknown variant */}
      <Tag variant="great">Text</Tag>
      {/* @ts-expect-error -- only layout components have style props */}
      <Tag mt="small">Text</Tag>
      {/* @ts-expect-error -- fluid is a boolean */}
      <Container fluid="yes" />
      {/* @ts-expect-error -- message is required */}
      <Snackbar onClose={() => undefined} />
      {/* @ts-expect-error -- unknown element attribute */}
      <NavigationMenu.Header heading="Text" />
      {/* @ts-expect-error -- icon is a component, not an element */}
      <NavigationMenu.BottomItem icon={icon} label="" wrapper={wrapper} />
    </>
  );
};
