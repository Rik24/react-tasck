import React, { useState } from 'react';
import styles from './Input.module.css';

interface InputProps {
  type?: 'text' | 'password' | 'number';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  clearable?: boolean;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value = '',
  onChange,
  clearable = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange?.(newValue);
  };

  const handleClear = () => {
    setInputValue('');
    onChange?.('');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={styles.container}>
      <input
        type={inputType}
        placeholder={placeholder}
        value={inputValue}
        onChange={handleChange}
        className={styles.input}
      />
      
      <div className={styles.icons}>
        {clearable && inputValue && (
          <button onClick={handleClear} className={styles.iconButton}>
            ✕
          </button>
        )}
        
        {type === 'password' && (
          <button onClick={togglePasswordVisibility} className={styles.iconButton}>
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        )}
      </div>
    </div>
  );
};