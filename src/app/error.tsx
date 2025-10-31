'use client';
import React, { FC } from 'react';

type ErrorProps = {
  error: {
    message: string;
    status?: number | string;
  };
  reset: () => void;
};

const Error: FC<ErrorProps> = ({ error }) => {
  console.error('error boundary:', error);

  return (
    <div className="w-[100vw] h-[100vh] flex justify-center items-center">
      <div className="border border-red-400 px-16 py-8 rounded-lg">
        <h3 className="text-red-500 text-center uppercase">
          {error.message || 'Something went wrong'}
        </h3>
      </div>
    </div>
  );
};

export default Error;
