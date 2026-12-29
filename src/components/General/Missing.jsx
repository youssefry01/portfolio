import React from 'react';
import { Link } from 'react-router-dom';

const Missing = ({ msg, msg2 }) => {
  return (
    <main className="flex flex-col items-center justify-center min-h-svh px-6 text-center bg-(--color-bg)">
      <h1 className="rise text-8xl lg:text-9xl font-bold tracking-tighter text-text">{msg}</h1>
      <p className="rise mt-4 text-lg text-text-muted" style={{ '--rise-delay': '80ms' }}>{msg2}</p>
      <Link
        to="/"
        className="rise mt-8 inline-flex items-center px-6 py-3 rounded-full border border-text bg-text text-bg font-semibold text-sm transition-shadow hover:shadow-lg"
        style={{ '--rise-delay': '160ms' }}
      >
        Back to home
      </Link>
    </main>
  );
};

export default Missing;
