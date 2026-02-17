import type { Meta, StoryObj } from '@storybook/react';
import { SidebarMenu } from './SidebarMenu';
import { useState } from 'react';


const meta = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SidebarMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const menuItems1Level = [
  { label: 'Home' },
  { label: 'About' },
  { label: 'Contact' },
];

const menuItems2Levels = [
  { 
    label: 'Products',
    children: [
      { label: 'Electronics' },
      { label: 'Clothing' },
      { label: 'Books' },
    ]
  },
  { 
    label: 'Services',
    children: [
      { label: 'Consulting' },
      { label: 'Development' },
    ]
  },
  { label: 'Support' },
];

export const OneLevel = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div style={{ padding: '50px' }}>
      <button onClick={() => setIsOpen(true)}>
        Open Menu
      </button>
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        menuItems={menuItems1Level}
      />
    </div>
  );
};

export const TwoLevels = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div style={{ padding: '50px' }}>
      <button onClick={() => setIsOpen(true)}>
        Open Menu with Submenu
      </button>
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        menuItems={menuItems2Levels}
      />
    </div>
  );
};