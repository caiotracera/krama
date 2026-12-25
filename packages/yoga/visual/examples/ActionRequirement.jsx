import React from 'react';
import { Dumbbell, Star, User } from '@kramaui/icons';
import { Img2d01 } from '@kramaui/illustrations';
import { ActionRequirement, Checkbox, Text } from '@kramaui/react';

const Example = () => (
  <ActionRequirement
    title="Welcome to the world of feeling good!"
    description={[
      'Choose your activities to start the journey.',
      'Track progress and adjust goals weekly.',
    ]}
    checkable={<Checkbox label="I agree to the Terms of Use" />}
    illustration={<Img2d01 width={375} height={375} />}
    list={
      <>
        <Text>
          <Dumbbell /> 1x/day standard access
        </Text>
        <Text mt="small">
          <User /> 4x/month 1-on-1 sessions
        </Text>
        <Text mt="small">
          <Star /> 2x/month premium classes
        </Text>
      </>
    }
  >
    <ActionRequirement.PrimaryButton>
      Start working
    </ActionRequirement.PrimaryButton>
    <ActionRequirement.SecondaryButton>
      Learn more
    </ActionRequirement.SecondaryButton>
  </ActionRequirement>
);

export const Default = () => <Example />;

export const Mobile = () => <Example />;
Mobile.mobile = true;

export const TextOnly = () => (
  <ActionRequirement
    title="Welcome to the world of feeling good!"
    description="Let’s make it a good day!"
    titleAsTextDisplay
  >
    <ActionRequirement.PrimaryButton>
      Start working
    </ActionRequirement.PrimaryButton>
  </ActionRequirement>
);
