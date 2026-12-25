import React from 'react';
import { Checkin, Dumbbell, User } from '@kramaui/icons';
import { Button, Card, EventCard, PlanCard, Text } from '@kramaui/react';

import Stack from '../Stack';

const Example = props => (
  <Card style={{ width: 500 }} {...props}>
    <Card.Header>
      <Text.H1>Hello,</Text.H1>
    </Card.Header>
    <Card.Content>
      <Text>This is a card, to display some content.</Text>
    </Card.Content>
    <Card.Actions>
      <Button.Link>Action</Button.Link>
    </Card.Actions>
  </Card>
);

export const Default = () => (
  <Stack>
    <Example />
    <Example hasShadow={false} />
    <Example ribbon={{ text: 'Ribbon' }} />
    <Example ribbon={{ text: 'Primary ribbon', variant: 'primary' }} />
  </Stack>
);

export const Event = () => (
  <EventCard
    style={{ width: 250 }}
    event={{ name: 'Yoga class', place: 'Krama Studio', time: '19:00' }}
    date={{ day: '19', dayOfWeek: 'thu', month: 'dec' }}
  />
);

export const Plan = () => (
  <Stack row>
    <PlanCard>
      <PlanCard.Tag variant="informative">Recommended for you</PlanCard.Tag>
      <PlanCard.Content
        title="Basic"
        currency="$"
        price="99.90"
        period="/mo"
        description="Billed every month"
      >
        <PlanCard.List>
          <PlanCard.ListItem icon={Checkin} text="2.900 gyms and studios" />
          <PlanCard.ListItem
            icon={Dumbbell}
            text="A long text that is cut because it does not fit"
          />
          <PlanCard.ListItem
            icon={User}
            text="A long text that takes the lines that it needs"
            truncate={false}
            onClick={() => {}}
          />
        </PlanCard.List>
      </PlanCard.Content>
      <PlanCard.Actions>
        <PlanCard.Button>Select this plan</PlanCard.Button>
        <PlanCard.ButtonText>See what is included</PlanCard.ButtonText>
      </PlanCard.Actions>
    </PlanCard>
    <PlanCard discount="SAVE 40%" variant="relax">
      <PlanCard.Content
        title="Gold"
        subtitle="For the whole family"
        currency="$"
        price="199.90"
        period="/mo"
        badgeColor="energy"
      >
        <PlanCard.List>
          <PlanCard.ListItem icon={User} text="4x/month 1-on-1 sessions" />
        </PlanCard.List>
      </PlanCard.Content>
    </PlanCard>
  </Stack>
);
