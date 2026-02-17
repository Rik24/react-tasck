import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';
import { useState } from 'react';

const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['info', 'success', 'error'],
    },
    duration: {
      control: { type: 'number', min: 1000, max: 10000, step: 1000 },
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    message: 'This is an info message',
    type: 'info',
    isVisible: true,
  },
};

export const Success: Story = {
  args: {
    message: 'Operation completed successfully!',
    type: 'success',
    isVisible: true,
  },
};

export const Error: Story = {
  args: {
    message: 'Something went wrong',
    type: 'error',
    isVisible: true,
  },
};

export const Interactive = () => {
  const [visible, setVisible] = useState(false);
  
  return (
    <div style={{ padding: '50px' }}>
      <button onClick={() => setVisible(true)}>
        Show Toast
      </button>
      <Toast
        message="This toast appears on button click!"
        type="success"
        isVisible={visible}
        onClose={() => setVisible(false)}
      />
    </div>
  );
};