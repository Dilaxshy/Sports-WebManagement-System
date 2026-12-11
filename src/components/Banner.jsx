import React from 'react';

export default function Banner({ title, sub }) {
  return (
    <div className="banner">
      <div className="banner-inner">
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  );
}
