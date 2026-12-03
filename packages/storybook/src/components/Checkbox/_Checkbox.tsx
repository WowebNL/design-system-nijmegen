import '@gemeentenijmegen/components-css';
import '@utrecht/component-library-react/dist/css-module';

type CheckboxState = 'default' | 'hover' | 'focus-visible' | 'disabled' | 'invalid';

export const argTypes = {
  id: {
    control: 'text',
    description: 'Unique identifier to associate it with a form field label',
  },
  checked: {
    control: 'boolean',
    description: 'Show the checkbox as checked',
  },
  indeterminate: {
    control: 'boolean',
    description: 'Show the checkbox as indeterminate',
  },
  state: {
    control: { type: 'select' },
    options: ['default', 'hover', 'focus-visible', 'disabled', 'invalid'],
    description: 'Show the checkbox in a specific state',
  },
};

interface CheckboxStoryProps {
  id?: string;
  checked?: boolean;
  indeterminate?: boolean;
  state?: CheckboxState;
}

export const CheckboxStory = ({ id, checked, indeterminate, state = 'default' }: CheckboxStoryProps) => {
  const className = ['nijmegen-checkbox', state !== 'default' && `nijmegen-checkbox--${state}`]
    .filter(Boolean)
    .join(' ');

  return (
    <input
      key={`${checked}-${indeterminate}`}
      ref={(input) => {
        if (input) input.indeterminate = Boolean(indeterminate);
      }}
      type="checkbox"
      id={id}
      className={className}
      defaultChecked={checked}
      disabled={state === 'disabled' || undefined}
      aria-invalid={state === 'invalid' || undefined}
    />
  );
};
