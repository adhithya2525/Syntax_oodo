import React, { useState, forwardRef } from 'react';
import { motion } from 'framer-motion';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, fullWidth = false, helperText, className = '', ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    
    // Base classes
    const inputClasses = `
      px-4 py-2 rounded-md border 
      bg-white 
      focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent
      transition-all duration-300 ease-in-out
      ${error ? 'border-red-500' : isFocused ? 'border-primary-light' : 'border-gray-300'}
      ${icon ? 'pl-10' : ''}
      ${fullWidth ? 'w-full' : ''}
      ${className}
    `;
    
    // Label animation variants
    const labelVariants = {
      focused: {
        y: -25,
        scale: 0.8,
        color: error ? '#EF4444' : isFocused ? '#87A96B' : '#36454F',
        x: -5,
      },
      unfocused: {
        y: 0,
        scale: 1,
        color: '#9CA3AF',
        x: 0,
      },
    };
    
    const shouldAnimateLabel = isFocused || (props.value && props.value.toString().length > 0);
    
    return (
      <div className={`relative mb-6 ${fullWidth ? 'w-full' : ''}`}>
        <div className="relative">
          {label && (
            <motion.label
              className="absolute left-4 top-2.5 inline-block transition-all duration-300 pointer-events-none"
              initial="unfocused"
              animate={shouldAnimateLabel ? 'focused' : 'unfocused'}
              variants={labelVariants}
            >
              {label}
            </motion.label>
          )}
          
          {icon && (
            <div className="absolute left-3 top-2.5 text-gray-400">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            className={inputClasses}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />
        </div>
        
        {(error || helperText) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-sm mt-1 ${error ? 'text-red-500' : 'text-gray-500'}`}
          >
            {error || helperText}
          </motion.div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
