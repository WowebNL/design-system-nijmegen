import { Meta, StoryObj } from '@storybook/react';
import type { StoryContext } from '@storybook/types';
import prettierBabel from 'prettier/parser-babel';
import * as prettier from 'prettier/standalone';
import * as ReactDOMServer from 'react-dom/server';
import { argTypes, CheckboxStory } from '../_Checkbox';

const meta = {
  title: 'Components/Checkbox/Html Implementation',
  id: 'html-checkbox',
  component: CheckboxStory,
  argTypes: argTypes,
  args: {},
  parameters: {
    status: {
      type: 'BETA',
    },
    docs: {
      source: {
        transform: (src: string, storyContext: StoryContext<any>): string => {
          // Ensure valid HTML in the Preview source
          const render =
            typeof storyContext.component === 'function'
              ? storyContext.component
              : typeof storyContext.component?.render === 'function'
                ? storyContext.component?.render
                : null;

          if (render) {
            return prettier.format(ReactDOMServer.renderToStaticMarkup(render(storyContext.args)), {
              parser: 'babel',
              plugins: [prettierBabel],
            });
          }
          return src;
        },
      },
    },
  },
} satisfies Meta<typeof CheckboxStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: '9b9c09db-940b-4637-bf23-e9219faf8e53',
    checked: false,
    indeterminate: false,
    state: 'default',
  },
};

export const Checked: Story = {
  args: { ...Default.args, checked: true },
};

export const Indeterminate: Story = {
  args: { ...Default.args, indeterminate: true },
};

export const Hover: Story = {
  args: { ...Default.args, state: 'hover' },
};

export const FocusVisible: Story = {
  args: { ...Default.args, state: 'focus-visible' },
};

export const Disabled: Story = {
  args: { ...Default.args, state: 'disabled' },
};

export const Invalid: Story = {
  args: { ...Default.args, state: 'invalid' },
};
