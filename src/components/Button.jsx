import React from 'react';

export default function Button({
  children,
  onClick,
  outline = false,
  type = 'button',
  className = '',
  disabled = false,
}) {
  return (
    <button
      type={type}
      className={`btn${outline ? ' outline' : ''}${className ? ' ' + className : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
