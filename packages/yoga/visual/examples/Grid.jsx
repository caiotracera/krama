import React from 'react';
import { Col, Container, Hide, Row } from '@kramaui/react';

const Cell = ({ children = 'Column' }) => (
  <div style={{ background: '#d8d8e0', marginBottom: 8 }}>{children}</div>
);

const Example = () => (
  <>
    <Container style={{ background: '#f5f5fa' }}>
      <Row>
        <Col xxs={4}>
          <Cell />
        </Col>
        <Col xxs={4}>
          <Cell />
        </Col>
        <Col xxs={4} hide={['xxs', 'xs']}>
          <Cell>Not on mobile</Cell>
        </Col>
      </Row>
      <Row>
        <Col xxs={12} md={6}>
          <Cell>Half on desktop</Cell>
        </Col>
        <Col xxs={4} xxs-start={9}>
          <Cell>Offset</Cell>
        </Col>
      </Row>
      <Hide md-start>Only on small screens</Hide>
      <Hide xxs xs>
        Not on the smallest screens
      </Hide>
    </Container>
    <Container fluid style={{ background: '#f5f5fa', marginTop: 24 }}>
      <Row>
        <Col xxs={12}>
          <Cell>Fluid container</Cell>
        </Col>
      </Row>
    </Container>
  </>
);

export const Desktop = () => <Example />;

export const Mobile = () => <Example />;
Mobile.mobile = true;
