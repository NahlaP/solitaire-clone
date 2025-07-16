import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UnitData {
  id: string;
  unit: string;
  shop: string;
  estimatedTradeDate?: string;
  floor?: string;
}

interface FloorPlanContextType {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  highlightedUnit: string | null;
  setHighlightedUnit: (unitId: string | null) => void;
  highlightedFromFloorPlan: string | null;
  setHighlightedFromFloorPlan: (unitId: string | null) => void;
  unitData: Record<string, UnitData>;
  setUnitData: (data: Record<string, UnitData>) => void;
}

const FloorPlanContext = createContext<FloorPlanContextType | undefined>(undefined);

export const useFloorPlanContext = () => {
  const context = useContext(FloorPlanContext);
  if (!context) {
    throw new Error('useFloorPlanContext must be used within a FloorPlanProvider');
  }
  return context;
};

interface FloorPlanProviderProps {
  children: ReactNode;
}

export const FloorPlanProvider: React.FC<FloorPlanProviderProps> = ({ children }) => {
  const [selectedTab, setSelectedTab] = useState('gf');
  const [highlightedUnit, setHighlightedUnit] = useState<string | null>(null);
  const [highlightedFromFloorPlan, setHighlightedFromFloorPlan] = useState<string | null>(null);
  const [unitData, setUnitData] = useState<Record<string, UnitData>>({});

  return (
    <FloorPlanContext.Provider
      value={{
        selectedTab,
        setSelectedTab,
        highlightedUnit,
        setHighlightedUnit,
        highlightedFromFloorPlan,
        setHighlightedFromFloorPlan,
        unitData,
        setUnitData,
      }}
    >
      {children}
    </FloorPlanContext.Provider>
  );
};