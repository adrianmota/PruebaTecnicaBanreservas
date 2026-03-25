import React, { ReactNode } from "react";
import { EmployeeManager } from "../managers/EmployeeManager";
import { EmployeeRepository } from "../repositories/EmployeeRepository";

export interface AppManager {
  employeeManager: EmployeeManager;
}

const defaultState: AppManager = {
  employeeManager: EmployeeManager.build(new EmployeeRepository()),
};

export const AppManagerContext = React.createContext<AppManager>(defaultState);

interface AppManagerProviderProps {
  children: ReactNode;
}

export const AppManagerProvider: React.FC<AppManagerProviderProps> = ({
  children,
}) => {
  const val = React.useMemo(() => defaultState, []);
  return (
    <AppManagerContext.Provider value={val}>
      {children}
    </AppManagerContext.Provider>
  );
};
