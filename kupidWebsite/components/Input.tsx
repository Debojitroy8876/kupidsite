import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, className, ...props }) => {
  return (
    <div className="mb-5 w-full">
      <label className="block text-sm text-white/80 mb-2">{label}</label>
      <input 
        className={`w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3.5 text-white text-base focus:outline-none focus:border-kupid-gold focus:ring-4 focus:ring-kupid-gold/20 transition-all duration-300 ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;