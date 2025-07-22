/**
 * Phase-to-color mapping utility for unit visualization on floor plans
 * Maps unit phase values to visual colors with corresponding MUI theme colors
 */

export interface UnitPhase {
  id: string;
  name: string;
  color: string;
  description: string;
}

/**
 * Available unit phases based on the API phase field values
 * These phases align with the floor plan legend
 * Pastel color scheme avoids conflicts with gold/yellow highlight and gray infrastructure
 */
export const UNIT_PHASES: Record<string, UnitPhase> = {
  'Pending Design': {
    id: 'pending_design',
    name: 'Pending Design',
    color: 'error.light', // Pastel pink/red - distinct from infrastructure
    description: 'Design phase has not started yet'
  },
  'Under Design': {
    id: 'under_design', 
    name: 'Under Design',
    color: 'secondary.light', // Pastel purple - avoids conflict with gold/yellow
    description: 'Design phase is in progress'
  },
  'Approved Design': {
    id: 'approved_design',
    name: 'Approved Design', 
    color: 'info.light', // Pastel blue - ready for next stage
    description: 'Design has been approved and construction can proceed'
  },
  'Unit Handed Over': {
    id: 'unit_handed_over',
    name: 'Unit Handed Over',
    color: 'success.light', // Pastel green - completed/delivered
    description: 'Unit has been completed and handed over to tenant'
  }
} as const;

/**
 * Gets the phase information for a unit based on its phase field
 * 
 * @param unitData - Unit data containing phase field
 * @returns Phase identifier key
 */
export function getUnitPhase(unitData?: {
  phase?: string;
  [key: string]: any;
}): keyof typeof UNIT_PHASES {
  if (!unitData || !unitData.phase) {
    return 'Pending Design'; // Default fallback
  }

  // Direct mapping from API phase field
  const phase = unitData.phase as keyof typeof UNIT_PHASES;
  
  // Check if the phase exists in our mapping
  if (UNIT_PHASES[phase]) {
    return phase;
  }
  
  // Fallback to Pending Design for unknown phases
  return 'Pending Design';
}

/**
 * Gets the MUI theme color for a unit phase
 * 
 * @param phase - Phase name or unit data
 * @returns MUI theme color string
 */
export function getPhaseColor(phase: keyof typeof UNIT_PHASES | { phase?: string }): string {
  if (typeof phase === 'string') {
    return UNIT_PHASES[phase]?.color || UNIT_PHASES['Pending Design'].color;
  }
  
  // Handle unitData object
  const phaseKey = getUnitPhase(phase);
  return UNIT_PHASES[phaseKey].color;
}

/**
 * Gets phase information for a unit
 * 
 * @param unitData - Unit data containing phase field
 * @returns Complete phase information
 */
export function getUnitPhaseInfo(unitData?: {
  phase?: string;
  [key: string]: any;
}): UnitPhase {
  const phase = getUnitPhase(unitData);
  return UNIT_PHASES[phase];
}

/**
 * Returns all available phases for legend display
 */
export function getAllPhases(): UnitPhase[] {
  return Object.values(UNIT_PHASES);
}