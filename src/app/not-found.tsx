'use client';
import React, { FC } from 'react';

const NotFound: FC = () => {
  return (
    <div className="w-[100vw] h-[100vh] flex justify-center items-center">
      <div className="border border-red-400 px-16 py-8 rounded-lg">
        <h3 className="text-red-500 text-center uppercase">Page Not Found</h3>
      </div>
    </div>
  );
};

export default NotFound;
