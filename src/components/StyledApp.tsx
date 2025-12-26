import React, { ReactNode } from "react";

interface StyledAppProps {
  children: ReactNode;
}

const StyledApp: React.FC<StyledAppProps> = function ({ children }) {
  return (
    <div className="min-h-screen bg-very-light-gray text-very-dark-blue-light-mode dark:bg-very-dark-blue-dark-mode dark:text-white">
      {children}
    </div>
  );
};

export default StyledApp;
