import * as React from 'react';
import { useState } from 'react';
import { Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useRouter } from 'src/routes/hooks';
import { getPhaseColor } from 'src/utils/phase-colors';

interface UnitData {
  id: string;
  unit: string;
  shop: string;
  estimatedTradeDate?: string;
  floor?: string;
  phase?: string;
}

interface GroundFloorProps {
  highlightedUnit?: string | null;
  unitData?: Record<string, UnitData>;
  setHighlightedFromFloorPlan?: (unitId: string | null) => void;
}

const GroundFloor: React.FC<GroundFloorProps> = ({
  highlightedUnit,
  unitData = {},
  setHighlightedFromFloorPlan,
}) => {
  const router = useRouter();
  const theme = useTheme();
  const [hoveredUnit, setHoveredUnit] = useState<string | null>(null);

  // Helper function to determine if a unit should be highlighted
  const isHighlighted = (unitId: string) => {
    return (
      (highlightedUnit && unitId.toLowerCase() === highlightedUnit.toLowerCase()) ||
      (hoveredUnit && unitId.toLowerCase() === hoveredUnit.toLowerCase())
    );
  };

  // Helper function to get highlight styles
  const getHighlightStyles = (unitId: string) => {
    if (isHighlighted(unitId)) {
      return {
        fill: 'rgb(255, 200, 0)',
        fillOpacity: 0.8,
        stroke: 'rgb(255, 150, 0)',
        strokeWidth: 3,
        filter: 'drop-shadow(0 0 10px rgba(255, 200, 0, 0.8))',
      };
    }
    return {};
  };

  // Helper function to get unit fill color based on phase
  const getUnitFillColor = (unitId: string) => {
    if (isHighlighted(unitId)) {
      return 'rgb(255, 200, 0)'; // Original yellow/gold highlight
    }
    
    const unit = unitData[unitId];
    if (unit && unit.phase) {
      // Get the theme color and resolve it to actual color value
      const themeColor = getPhaseColor(unit.phase);
      
      // Map MUI theme color paths to actual colors
      switch (themeColor) {
        case 'error.light':
          return theme.palette.error.light;
        case 'secondary.light':
          return theme.palette.secondary.light;
        case 'info.light':
          return theme.palette.info.light;
        case 'success.light':
          return theme.palette.success.light;
        default:
          return 'white'; // Fallback
      }
    }
    
    return 'white'; // Default color when no phase data
  };

  // Helper function to get tooltip title
  const getTooltipTitle = (unitId: string) => {
    const unit = unitData[unitId];
    if (unit && unit.shop) {
      return unit.shop;
    }
    return unitId; // Fallback to unit ID if no shop name
  };

  // Helper function to handle unit click
  const handleUnitClick = (unitId: string) => {
    const unit = unitData[unitId];
    if (unit && unit.id) {
      router.push(`/unit/${encodeURIComponent(unit.id)}`);
    }
  };

  // Helper function to render a unit with tooltip and click handler
  const renderUnitWithTooltip = (unitId: string, children: React.ReactNode) => {
    // Clone the child element and add onClick and hover handlers
    const childElement = React.cloneElement(children as React.ReactElement, {
      onClick: () => handleUnitClick(unitId),
      onMouseEnter: () => {
        setHoveredUnit(unitId);
        setHighlightedFromFloorPlan?.(unitId);
      },
      onMouseLeave: () => {
        setHoveredUnit(null);
        setHighlightedFromFloorPlan?.(null);
      },
      style: {
        ...(children as React.ReactElement).props.style,
        cursor: 'pointer',
      },
    });

    return (
      <Tooltip title={getTooltipTitle(unitId)} placement="top" arrow>
        {childElement}
      </Tooltip>
    );
  };

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1191 842"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      style={{
        fillRule: 'evenodd',
        clipRule: 'evenodd',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        strokeMiterlimit: 10,
      }}
    >
      <path
        id="back_of_house"
        d="M659.16,463.52L616.68,463.52L616.68,448.04L614.28,448.04L614.28,442.04L616.68,442.04L616.68,421.28L661.8,421.28L661.8,419.84L659.16,419.84L659.16,411.08L661.8,411.08L661.8,386.6L661.08,386.6L661.08,381.32L670.44,381.32L670.44,386.72L669.72,386.72L669.72,389.24L670.44,389.24L670.44,437.72L673.2,437.72L673.2,442.64L670.44,442.64L670.44,447.8L690,447.8L690,431.84L701.76,431.84L701.76,441.68L712.08,441.68L712.08,448.52L713.04,448.52L713.04,455.84L710.28,455.84L710.28,495.92L781.44,496.04L781.44,493.4L786.24,493.4L786.24,536.96L786.84,536.96L786.84,542.36L787.92,542.36L787.92,543.92L806.64,543.92L806.64,548.96L804.36,548.96L804.48,557.12L804.48,558.8L788.64,558.8L788.64,569.24L778.32,566.72L778.32,558.8L776.76,558.8L776.76,557.12L777.96,557.12L777.96,542.36L777.48,542.36L777.48,536.96L777.96,536.96L777.96,507.68L769.92,507.68L769.92,504.32L661.68,504.32L661.68,473L659.16,473L659.16,463.52ZM1009.2,610.76L1015.08,616.52L1019.76,621.08L1020.6,621.92L1021.32,621.08L1022.4,620L1029,626.6L1027.08,628.52L1057.32,658.76L1072.08,644L1073.4,642.56L1055.76,624.92L1060.56,620L1061.4,619.16L1062.24,620L1067.04,624.92L1084.8,642.56L1086.12,644L1071.36,658.76L1065.48,664.52L1056.24,673.88L1023,707.12L1020.96,705.08L997.56,681.56L940.92,681.56L940.92,713.48L702.12,713.48L702.12,692.84L670.08,692.84L670.08,699.56L638.4,699.56L638.4,723.32L624.12,723.32L624.12,676.64L452.88,676.64L452.88,677.48L452.64,698.36L443.52,698.36L443.52,677.48L405.24,677.48L405.24,713.84L392.28,713.84L392.28,668.24L82.32,668.36L82.32,628.88L50.16,628.88L50.16,481.88L75,481.88L74.921,509.889L75,503.48L83.04,503.48L83.04,513.2L117.96,513.2L117.96,522.2L83.04,522.2L83.04,530.72L58.32,530.72L58.32,578.72L60.84,578.72L60.84,586.76L59.64,586.76L59.64,591.44L58.32,591.44L58.32,621.08L74.04,621.08L74.04,618.44L82.08,618.44L82.08,621.08L91.56,621.08L91.56,660.44L105.96,660.44L105.96,657.44L111.96,657.44L111.96,660.44L114.72,660.44L114.72,657.44L120,657.32L120,660.44L126.12,660.44L126.12,637.04L134.52,637.04L134.52,660.44L156.24,660.44L156.24,657.56L174.96,657.56L174.96,660.44L196.68,660.44L196.68,657.92L215.16,657.92L215.16,660.44L248.52,660.44L248.52,657.92L256.44,657.92L256.44,660.44L322.08,660.44L322.08,657.92L330,657.92L330,660.44L352.2,660.44L352.2,655.16L392.16,655.16L392.12,629.72L382.92,629.72L382.92,622.28L361.08,622.28L361.08,608.36L392.04,608.36L392.097,614.945L392.04,578.84L400.8,578.84L400.8,655.16L405.84,655.16L405.84,668.12L411.12,668.12L411.12,665.48L419.52,665.48L419.52,668.12L481.56,668.12L481.56,665.48L489.72,665.48L489.72,668.12L551.4,668.12L551.4,665.48L559.68,665.48L559.68,668.12L608.76,668.12L608.76,668.96L631.68,668.96L631.68,690.32L658.44,690.32L658.44,685.04L667.08,685.04L667.08,682.76L675.84,682.76L675.84,685.4L709.92,685.4L709.92,705.08L723.84,705.08L723.84,702.56L733.08,702.56L733.08,705.08L888.6,705.08L888.6,702.32L896.52,702.32L896.52,705.08L933.72,705.08L933.72,673.88L1022.04,673.88L1022.04,671.12L1030.08,671.12L1030.08,673.88L1042.08,673.88L1051.44,664.52L1045.56,658.76L1013.4,626.6L1008.84,621.92L1003.44,616.52L1009.2,610.76ZM1003.44,616.52L1001.88,618.08L997.92,614.12L994.08,618.08L990.96,621.08L983.52,613.64L986.52,610.76L990.48,606.68L978.24,594.44L978.6,594.08L972.6,588.08L975.24,585.44L979.32,581.6L983.28,585.44L984.6,586.64L985.8,585.44L986.88,586.64L987.12,586.88L986.28,587.84L992.88,594.44L1005.24,606.68L1009.2,610.76L1006.2,613.64L1005.72,614.12L1003.44,616.52ZM112.56,327.32L112.56,313.64L119.52,313.64L119.52,304.64L152.64,304.64L152.64,309.2L156,309.2L156,317.24L153.96,317.24L153.96,321.92L156,321.92L156,327.2L160.68,327.2L160.68,334.52L143.52,334.52L143.52,327.32L112.56,327.32ZM659.88,243.08L659.16,243.08L659.16,237.68L659.88,237.68L659.88,233.96L620.64,233.96L620.64,179.24L662.04,179.24L662.04,156.44L670.92,156.44L670.92,169.16L701.64,169.16L701.64,223.16L710.76,223.16L710.76,236.96L715.8,239.24L789.72,239.24L789.72,237.92L794.4,237.92L794.4,239.24L798.84,239.24L799.08,240.68L800.28,247.28L776.76,247.28L776.76,249.8L768.72,249.8L768.72,247.28L742.08,247.28L742.08,249.8L734.04,249.8L734.04,247.28L710.64,247.28L710.64,249.8L701.64,249.8L701.64,236.84L699.12,236.84L699.12,236.48L691.2,236.48L691.2,233.72L670.68,233.72L670.68,233.24L667.92,233.24L667.92,237.8L668.64,237.8L668.64,243.08L667.92,243.08L667.92,244.76L680.4,244.76L680.4,265.28L670.68,265.28L670.68,278.24L671.88,278.24L671.88,282.92L670.56,282.92L670.56,287.48L670.2,287.48L670.2,291.8L660.36,289.52L660.36,281.6L659.88,281.6L659.88,243.08ZM352.56,184.04L350.04,184.04L350.04,176L352.56,176L352.56,145.88L359.88,145.88L359.88,141.8L391.8,141.8L391.92,194.36L352.56,194.36L352.56,184.04ZM128.04,434.6L128.04,425.96L131.04,425.96L131.04,406.52L139.08,406.52L139.08,442.4L165,442.4L165,439.88L172.8,439.88L172.8,442.4L195.12,442.4L195.12,450.44L195.6,454.16L187.56,454.16L186.96,450.44L172.68,450.44L172.68,453.08L164.64,453.08L164.64,450.44L139.68,450.44L139.68,453.08L131.04,453.08L131.04,434.6L128.04,434.6ZM471.36,204.8L471.36,196.76L473.4,196.76L473.4,192.2L474.72,192.2L474.72,150.92L482.76,150.92L482.76,172.52L516.6,172.52L516.6,204.32L515.76,204.32L515.76,206.6L519.12,206.6L519.12,214.04L497.04,213.92L497.04,216.68L489.72,216.68L489.72,213.92L482.4,213.92L482.4,216.68L474.72,216.68L474.72,204.8L471.36,204.8ZM352.92,436.4L349.44,436.4L349.44,428.48L413.64,428.48L413.64,425.48L422.64,425.48L422.64,428.48L426,428.48L426,436.52L453.84,436.52L453.84,380.12L462.12,380.12L462.12,421.4L507.24,421.4L507.24,464.36L462.12,464.36L462.12,503.36L462.72,503.36L462.72,509.48L453.84,509.48L453.84,508.88L453.36,508.88L453.36,503.48L453.84,503.48L453.84,492.08L442.2,492.08L442.2,496.28L427.8,496.28L427.8,492.08L422.88,492.08L422.88,467.48L413.64,467.48L413.64,460.64L411,460.64L411,452.6L413.64,452.6L413.64,436.4L360.84,436.4L360.84,439.52L352.92,439.52L352.92,436.4Z"
        style={{
          fill: 'rgb(153,153,153)',
          stroke: 'rgb(153,153,153)',
          strokeWidth: '0.1px',
        }}
      />
      <path
        id="front_of_house"
        d="M95.88,401.12L93.48,403.4L87.6,397.52L59.4,425.84L65.16,431.6L62.4,434.6L61.2,440.24L52.32,481.88L50.16,481.88L50.16,524.36L28.2,524.36L28.2,440.24L30.12,434.6L31.08,431.6L33.12,425.84L42.6,397.52L53.28,365.84L61.8,340.4L63.36,337.52L73.08,318.68L75.72,313.64L79.92,305.24L113.88,239.72L121.08,225.68L134.88,215.12L149.52,204.08L180.6,180.44L196.08,168.68L207.48,160.04L247.92,141.8L248.16,141.68L249.6,141.08L259.92,136.4L286.32,124.52L315.12,119.96L316.32,119.84L468.72,119.96L476.16,119.84L718.8,113.6L726.36,119.84L726.6,119.96L732.12,124.52L746.4,136.4L752.04,141.08L815.76,193.64L824.4,200.72L856.92,227.6L862.32,233.96L887.52,263.24L906.72,285.44L928.08,310.4L945,330.08L968.04,356.84L973.08,362.84L987.36,379.4L995.88,389.24L995.04,397.16L991.08,434.36L996.36,439.52L1012.44,455.6L1019.4,440.24L1019.76,439.52L1019.76,439.4L1020.6,440.24L1036.56,455.6L1071.24,489.08L1079.4,497L1091.16,508.4L1157.64,572.48L1131.84,598.28L1106.04,572.48L1041.72,508.4L1041.48,497L1020.72,489.08L980.16,455.6L961.68,440.24L960.72,439.52L962.16,434.36L972.84,397.16L964.92,389.24L955.2,379.4L949.68,384.8L934.08,400.28L918.6,384.8L917.16,383.24L912.24,378.32L927.72,362.84L933.6,356.84L916.56,330.08L892.44,310.4L873.6,285.44L842.04,263.24L827.76,271.88L824.16,274.16L811.08,292.88L808.92,295.88L790.32,314.48L791.52,318.68L794.16,328.52L796.44,337.16L798.12,338.12L803.28,341.24L805.32,342.44L806.16,343.04L812.4,346.76L815.88,354.08L822.12,367.64L823.08,369.56L826.2,376.4L826.32,376.52L826.92,376.52L852.6,391.04L855.36,394.64L855.48,394.88L859.8,406.76L864.48,419.96L864.84,421.16L870.36,426.92L870.84,427.52L889.32,439.52L915.96,456.8L960.72,439.52L981.6,456.8L1020.72,489.08L1000.92,493.04L988.92,519.8L987.12,524L1002.12,530.72L987.84,562.52L986.76,565.04L985.68,567.44L979.32,581.6L972.6,588.08L913.2,611L912.36,611.36L907.92,611L864.36,567.44L863.04,565.04L865.44,562.52L863.4,530.72L862.92,524L862.68,519.8L835.8,493.04L799.56,456.8L782.4,439.52L770.28,427.52L769.8,426.92L768.84,425.96L736.2,393.44L725.76,382.88L699,376.52L698.52,376.4L670.2,369.56L670.2,374.84L672.12,374.84L672.12,376.04L671.28,379.4L669.6,379.4L669.6,381.32L661.8,381.32L661.8,379.4L661.92,376.04L661.92,374.84L662.04,369.56L662.04,367.64L605.88,354.08L596.16,365.84L595.56,366.68L577.44,388.64L577.44,403.28L577.2,404L577.92,404L577.92,472.76L605.88,505.16L608.04,507.68L627.84,530.6L679.44,542.96L711,550.52L775.2,565.88L778.32,566.72L788.64,569.24L789.48,569.48L792.24,570.08L824.28,577.76L824.88,578L843.24,582.32L845.04,582.8L849.478,582.32L849.24,582.08L864.12,567.2L878.88,582.08L908.04,611.36L886.56,619.52L886.461,619.423L886.8,621.68L886.8,621.8L872.88,627.08L847.44,636.8L807,627.08L784.56,621.8L784.44,621.68L744.12,612.08L720,606.2L690.6,599.24L602.04,578L519,585.44L518.04,585.56L513.48,585.44L469.08,578L468.24,577.76L422.88,570.08L400.68,570.08L400.68,574.16L401.28,574.16L401.28,578.84L392.04,578.84L392.04,570.08L117.84,570.08L117.84,556.76L117.96,554.12L117.96,512.84L170.04,502.64L247.2,487.52L242.76,452.72L242.76,450.08L242.64,447.2L242.52,443.84L242.28,436.76L242.04,436.76L242.04,433.76L283.44,433.76L283.44,443.84L285.36,443.84L285.36,447.2L283.44,447.2L283.44,450.08L283.68,450.08L283.68,502.64L299.16,518.12L453.84,518.12L453.84,509.48L463.56,509.48L463.56,514.16L461.88,514.16L461.88,518.12L513.36,518.12L520.08,507.68L521.76,505.16L542.52,472.76L546.84,466.16L546.84,418.52L577.2,418.4L546.84,418.4L546.84,404L547.08,404L547.08,403.28L547.32,388.76L547.32,388.64L528.84,366.68L461.64,366.68L461.64,372.2L462.12,372.2L462.12,380.12L453.36,380.12L453.36,373.52L452.76,373.52L452.76,372.2L452.88,366.68L361.92,366.68L344.311,383.391L347.04,386.12L345.96,387.32L353.4,394.52L343.92,404L342.6,405.44L340.44,407.48L335.16,412.76L327.84,405.44L326.52,406.76L325.08,405.44L323.659,404.019L322.2,405.56L283.44,405.56L283.44,418.302L283.476,418.302L283.476,433.649L241.956,433.649L240.167,418.4L240.12,418.4L240,417.68L227.64,406.4L205.56,405.56L149.76,403.28L139.08,402.8L139.08,406.52L131.04,406.52L131.04,402.56L95.88,401.12L100.68,395.6L99,397.52L95.88,401.12ZM525.6,554.12L523.92,556.76L529.92,565.88L599.28,550.52L599.28,542.96L588.48,530.6L568.68,507.68L566.52,505.16L555.48,507.68L548.76,518.12L533.16,542.48L525.6,554.12ZM760.56,578L759.96,577.76L759.96,578L754.8,599.24L784.32,606.2L786.48,597.56L788.64,588.44L789.48,584.84L780.84,582.8L778.92,582.32L760.56,578ZM844.2,597.56L806.4,588.44L806.4,612.08L846.84,621.68L846.48,619.28L844.2,597.56ZM229.92,514.88L217.2,518.12L198.48,523.04L198.48,542.48L235.44,542.48L235.44,514.88L229.92,514.88ZM133.68,554.12L189.48,554.12L185.28,542.48L178.08,523.04L176.4,518.12L149.88,523.04L133.68,525.92L133.68,554.12ZM792.6,376.52L792.48,376.52L792.36,376.4L775.32,393.44L808.44,426.56L814.08,426.92L821.28,421.16L822.84,419.96L822.84,406.76L792.6,376.52ZM341.52,386.12L333.12,394.52L340.44,387.32L341.52,386.12ZM374.64,340.88L447.12,340.88L447.6,338.72L448.32,335.36L452.88,313.64L374.64,313.64L374.64,340.88ZM490.32,311.84L490.32,313.64L490.2,335.36L493.44,338.72L514.8,338.72L518.16,335.36L518.16,311.84L514.8,308.48L493.44,308.48L490.32,311.84ZM536.16,338.72L539.04,343.04L550.68,342.44L573,341.48L573.12,342.44L599.64,341.24L605.64,338.12L605.88,337.16L607.8,328.52L604.92,318.68L602.52,318.68L569.4,314.48L546,311.48L543.72,311.12L541.56,311.84L522.72,317.96L534,335.36L536.16,338.72ZM297.84,267.56L293.16,253.88L264.36,168.68L217.2,180.44L186.36,204.08L171.96,215.12L241.44,284.6L243.84,283.88L267.6,276.68L272.88,283.88L273.36,284.6L276.96,289.52L277.32,290.12L279.48,289.52L283.92,288.08L297.84,283.88L297.84,267.56ZM550.56,266.84L558.72,267.56L573.84,268.76L550.56,266.84ZM550.56,266.84L550.56,164.72L537,161.12L518.88,156.2L482.04,146.24L482.04,150.92L475.44,150.92L475.44,144.44L465.96,141.8L391.8,141.92L359.88,141.92L359.76,145.76L353.28,145.76L353.28,141.8L308.88,141.8L309.84,168.68L312.96,253.88L312.96,272.6L324,283.88L328.08,288.08L328.08,294.2L331.68,294.2L331.68,297.56L346.92,297.56L346.92,287.84L352.56,287.72L357.24,287.72L529.68,287.84L529.68,287.72L548.76,268.76L549.96,267.56L550.56,266.84ZM573.84,268.76L653.28,287.72L653.4,287.84L660.36,289.52L670.2,291.8L693.96,297.56L717.84,303.2L739.92,308.48L750.84,311.12L752.04,311.48L772.68,295.88L776.76,292.88L801.48,274.16L804.48,271.88L803.04,263.24L800.28,247.28L799.08,240.68L798,233.96L764.76,200.72L771.84,193.64L719.16,141.08L714.6,136.4L670.08,141.08L670.08,156.44L662.76,156.44L662.76,141.68L661.44,141.8L661.32,141.8L636.84,144.44L620.64,146.12L620.64,156.2L573.84,161.12L573.84,268.76ZM228.12,303.2L232.2,297.56L232.8,296.72L228.12,303.2ZM228.12,303.2L217.2,292.4L210.12,285.32L203.88,291.44L203.04,292.4L202.2,291.44L195.96,285.32L195.36,284.6L173.4,262.76L170.16,259.4L145.939,235.179L140.04,239.72L115.08,305.24L119.52,305.24L119.28,313.64L112.32,313.64L112.56,318.68L102.12,318.68L95.04,337.52L97.2,340.4L117.36,365.84L224.64,365.84L228.24,354.08L230.4,346.76L231.6,343.04L232.2,340.88L233.88,335.6L234,333.68L239.76,314.96L238.44,313.64L236.76,311.84L228.12,303.2ZM1078.44,603.2L1084.68,596.96L1086,598.4L1086.24,598.64L1084.92,600.08L1095.48,610.64L1097.4,608.72L1099.2,610.64L1103.52,614.84L1120.2,598.4L1121.52,596.96L1125.96,592.64L1131.72,598.4L1102.68,627.44L1078.44,603.2Z"
        style={{
          fill: 'rgb(219,219,219)',
          stroke: 'rgb(219,219,219)',
          strokeWidth: '0.1px',
        }}
      />
      <g id="void_outline">
        <g id="outline" transform="matrix(0.12,0,0,0.12,0,215.36)">
          <path
            d="M1654,2564L1654,2726L1962,2726L1962,2496L1916,2496L1654,2564"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-187.48)">
          <path
            d="M3122,4403L3726,4403L3774,4176L3122,4176L3122,4403"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,0.12,0.12,0,589.68,-221.56)">
          <path
            d="M6750,1806L6947,1806L7027,2143L6826,2121L6750,1806"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-187.84)">
          <path
            d="M4356,4215L4492,4424L4775,4411L4776,4419L4997,4409L5047,4383L5065,4303L5041,4221L5021,4221L4531,4158L4356,4215"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-38.68)">
          <path
            d="M6461,3601L6737,3877L6784,3880L6857,3822L6857,3712L6603,3459L6461,3601"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="small_outlines">
        <g transform="matrix(0,0.12,0.12,0,-206.34,399.74)">
          <path
            d="M945.5,2702.5L1020.5,2702.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(-0.12,0,0,0.12,797.52,585.68)">
          <path
            d="M3269,1068L3377,1068"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="outline1">
        <g transform="matrix(0.12,0,0,0.12,0,13.88)">
          <path
            d="M489,5755L233,5756L235,3553L515,2721L1009,1765L1066,1721L1729,1218L2386,922L2636,883L3906,884L5990,831L7141,1781L8299,3128L8259,3504L8437,3681L8498,3546L9730,4736L9656,4962L8871,5747L8515,6027L8319,5976L3016,5977L2718,6038L2335,6054L2053,6030L1670,6070L1281,6040L1045,6032L955,6048L480,6045L489,5755"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(-0.12,0,0,0.12,78.36,206.72)">
          <path
            d="M235,2647L418,2647"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,9.44)">
        <g id="_1A_Leaseline">
          <path
            d="M2017,3536L2362,3536L2362,3402L2000,3402L2001,3408L2016,3529L2017,3536"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline1">
        <g transform="matrix(0,-0.12,-0.12,0,993.18,973.58)">
          <path
            d="M4626.5,3460.5L4746.5,3460.5L4746.5,3719.5L4626.5,3719.5L4626.5,3460.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.112178,-0.0426152,-0.0426152,-0.112178,145.57,1137.82)">
          <path
            d="M7306.28,1844.77L7497.76,1844.77L7286.31,2318.76L7126.35,2246.88L7306.28,1844.77"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,252.66,721.82)">
          <path
            d="M329.5,1419.5L774.5,1419.5L774.5,1687.5L329.5,1687.5L329.5,1419.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,553.04)">
          <path
            d="M7841,1071L8313,1071L8525,1284L8472,1337L7841,1337L7841,1071"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.0848528,-0.0848528,-0.0848528,-0.0848528,471.102,1544.1)">
          <path
            d="M8927.92,1679.86L9123.08,1679.86L9122.37,1947.85L8927.92,1947.14L8927.92,1679.86"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline2">
        <g transform="matrix(0,-0.12,-0.12,0,824.94,1389.26)">
          <path
            d="M5631.5,1290.5L5803.5,1290.5L5803.5,1023.5L5631.5,1023.5L5631.5,1290.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,490.98,1031.06)">
          <path
            d="M2643.5,1693.5L3023.5,1693.5L3023.5,822.5L2643.5,822.5L2643.5,1693.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,0.12,0.12,0,-215.22,526.46)">
          <path
            d="M-17.5,2211.5L853.5,2211.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,1370.22,1025.3)">
          <path
            d="M6462.5,4945.5L6483.5,4945.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.0848528,-0.0848528,-0.0848528,-0.0848528,462.324,1553.75)">
          <path
            d="M8292.63,1685L9879.37,1685"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,604.64)">
          <path
            d="M5201,989L7841,989"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,594.8)">
          <path
            d="M7841,1071L7841,989L5584,989"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,580.88)">
          <path
            d="M5320,1187L5320,989L5584,989L5584,1105L5320,1105"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline3">
        <g transform="matrix(0.00123387,-0.119994,-0.119994,-0.00123387,629.429,1193.89)">
          <path
            d="M3912.9,851.518L4301.92,851.518L4295.1,1515.48L3906.08,1515.48L3912.9,851.518"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,703.26,1261.22)">
          <path
            d="M4482.5,944.5L4871.5,944.5L4871.5,1422.5L4482.5,1422.5L4482.5,944.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,740.52,1298.48)">
          <path
            d="M4793,1112L5182,1112L5182,1255L4793,1255L4793,1112"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,0.12,0.12,0,473.58,84.38)">
          <path
            d="M4935.5,1254.5L5324.5,1254.5L5324.5,1112.5L4935.5,1112.5L4935.5,1254.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,549.32)">
          <path
            d="M3377,1371L3771,1371L3772,1242L3696,1242L3696,1068L3377,1068L3377,1371"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,455.48)">
          <path
            d="M763,1708L883,1708L883,1683L933,1683L933,1513L763,1513L763,1708"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,540.2)">
          <path
            d="M686,1068L1716,1068L1716,1447L744,1447L744,1184L686,1184L686,1068"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,455.48)">
          <path
            d="M933,1708L956,1708L956,1683L1000,1682L1000,1708L1051,1708L1051,1513L933,1513L933,1708L956,1708L956,1683"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline4">
        <g transform="matrix(0.12,0,0,0.12,0,370.52)">
          <path
            d="M486,2088L617,2088L617,2066L684,2066L684,1963L642,1963L642,1841L486,1841L486,2088"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,370.52)">
          <path
            d="M684,2066L684,2088L852,2088L852,1841L642,1841L642,1963L684,1963L684,2088"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,397.62,937.82)">
          <path
            d="M1866.5,917.5L2245.5,917.5L2245.5,1597.5L1866.5,1597.5L1866.5,917.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      {renderUnitWithTooltip(
        'GFT-61A',
        <g id="GFT-61A" transform="matrix(0.12,0,0,0.12,0,229.04)">
          <path
            d="M4629,2322L4366,2731L4416,2807L4994,2679L4994,2616L4721,2301L4629,2322"
            style={{
              fill: getUnitFillColor('GFT-61A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-61A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-61A') ? 9 : 7,
              ...getHighlightStyles('GFT-61A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-30',
        <g id="GF-30" transform="matrix(0.12,0,0,0.12,0,-309.76)">
          <path
            d="M5826,4555L5826,4552L5760,4552L5760,4529L5589,4529L5589,4525L5566,4525L5566,4563L5572,4563L5572,4607L5566,4607L5566,4621L5670,4621L5670,4792L5589,4792L5589,4900L5599,4900L5599,4939L5588,4939L5588,4977L5585,4977L5585,5013L5781,5060L5833,5073L5836,5062L5844,5064L5847,5049L5847,4555L5826,4555"
            style={{
              fill: getUnitFillColor('GF-30'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-30') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-30') ? 9 : 7,
              ...getHighlightStyles('GF-30'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-73',
        <g id="GF-73" transform="matrix(0.12,0,0,0.12,0,388.52)">
          <path
            d="M1458,2266L1639,2266L1639,2245L1716,2245L1716,1513L1458,1513L1458,2266"
            style={{
              fill: getUnitFillColor('GF-73'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-73') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-73') ? 9 : 7,
              ...getHighlightStyles('GF-73'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-43',
        <g id="GF-43" transform="matrix(0.12,0,0,0.12,0,19.64)">
          <path
            d="M5934,3517L5934,3574L5942,3574L5942,3635L6157,3635L6407,3386L6242,3222L6232,3231L6218,3218L5934,3517"
            style={{
              fill: getUnitFillColor('GF-43'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-43') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-43') ? 9 : 7,
              ...getHighlightStyles('GF-43'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-44',
        <g id="GF-44" transform="matrix(0.12,0,0,0.12,0,-22.84)">
          <path
            d="M5861,3336L5848,3386L5848,3843L5866,3843L5866,3871L5934,3871L6218,3572L6205,3558L6215,3548L6048,3381L5861,3336"
            style={{
              fill: getUnitFillColor('GF-44'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-44') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-44') ? 9 : 7,
              ...getHighlightStyles('GF-44'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-14C',
        <g id="GF-14C" transform="matrix(0.12,0,0,0.12,0,117.32)">
          <path
            d="M1092,2798L1092,2852L1139,3263L1313,3231L1261,2776L1164,2776L1164,2798L1092,2798"
            style={{
              fill: getUnitFillColor('GF-14C'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-14C') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-14C') ? 9 : 7,
              ...getHighlightStyles('GF-14C'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-37',
        <g id="GF-37" transform="matrix(0.12,0,0,0.12,0,-90.76)">
          <path
            d="M7207,4266L7237,4236L7256,4255L7572,3939L7554,3921L7592,3884L7610,3901L7635,3876L7593,3834L7661,3766L7703,3808L7780,3730L7638,3507L7503,3642L7508,3646L7482,3672L7478,3667L7126,4021L7138,4036L7128,4045L7129,4047L7208,4266"
            style={{
              fill: getUnitFillColor('GF-37'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-37') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-37') ? 9 : 7,
              ...getHighlightStyles('GF-37'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-32A',
        <g id="GF-32A" transform="matrix(0.12,0,0,0.12,0,-301.84)">
          <path
            d="M6472,4597L6473,4956L6704,4781L6669,4576L6472,4576"
            style={{
              fill: getUnitFillColor('GF-32A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-32A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-32A') ? 9 : 7,
              ...getHighlightStyles('GF-32A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-31A',
        <g id="GF-31A" transform="matrix(0.12,0,0,0.12,0,-289.48)">
          <path
            d="M5847,4494L5847,4880L5844,4895L5852,4897L5849,4908L6050,4956L6057,4926L6057,4473L5922,4473L5922,4494L5847,4494"
            style={{
              fill: getUnitFillColor('GF-31A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-31A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-31A') ? 9 : 7,
              ...getHighlightStyles('GF-31A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-72',
        <g id="GF-72" transform="matrix(0.12,0,0,0.12,0,388.52)">
          <path
            d="M2071,1970L1979,1970L1979,1513L1733,1513L1733,1525L1716,1525L1716,2245L1793,2245L1793,2266L2071,2266L2071,1970"
            style={{
              fill: getUnitFillColor('GF-72'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-72') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-72') ? 9 : 7,
              ...getHighlightStyles('GF-72'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-01',
        <g id="GF-01" transform="matrix(0.12,0,0,0.12,0,388.52)">
          <path
            d="M1121,2266L1224,2266L1224,2255L1263,2255L1263,2266L1302,2266L1302,2242L1458,2242L1458,1513L1200,1513L1200,1813L1121,1813L1121,2266"
            style={{
              fill: getUnitFillColor('GF-01'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-01') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-01') ? 9 : 7,
              ...getHighlightStyles('GF-01'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-64',
        <g id="GF-64" transform="matrix(0.12,0,0,0.12,0,396.2)">
          <path
            d="M3426,2266L3426,2244L3496,2244L3496,2266L3524,2266L3524,1989L3544,1989L3544,2008L3782,2008L3780,1523L3785,1494L3524,1449L3339,1449L3339,1483L3344,1483L3344,1522L3340,1522L3340,2158L3382,2158L3382,2266L3426,2266"
            style={{
              fill: getUnitFillColor('GF-64'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-64') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-64') ? 9 : 7,
              ...getHighlightStyles('GF-64'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-59',
        <g id="GF-59" transform="matrix(0.12,0,0,0.12,0,470.6)">
          <path
            d="M5916,1790L5916,1943L5954,1943L5954,1954L6032,1954L6032,1933L6109,1933L6109,1954L6483,1954L6483,1277L6490,1248L6046,1141L6039,1171L6039,1790L5916,1790"
            style={{
              fill: getUnitFillColor('GF-59'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-59') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-59') ? 9 : 7,
              ...getHighlightStyles('GF-59'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-57',
        <g id="GF-57" transform="matrix(0.12,0,0,0.12,0,490.16)">
          <path
            d="M7138,1238L7123,1199L7062,1222L6725,1141L6721,1155L6684,1146L6677,1173L6677,1469L6483,1469L6483,1791L6922,1791L6922,1774L6955,1774L6955,1768L7022,1768L7022,1791L7138,1791L7138,1238"
            style={{
              fill: getUnitFillColor('GF-57'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-57') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-57') ? 9 : 7,
              ...getHighlightStyles('GF-57'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-56',
        <g id="GF-56" transform="matrix(0.12,0,0,0.12,0,464.12)">
          <path
            d="M7138,2008L7405,2008L7405,1985L7471,1985L7471,2008L7781,2008L7781,1748L7841,1748L7841,1184L7824,1141L7603,1227L7609,1241L7572,1255L7562,1228L7416,1284L7428,1315L7395,1327L7390,1314L7123,1416L7138,1455L7138,2008"
            style={{
              fill: getUnitFillColor('GF-56'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-56') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-56') ? 9 : 7,
              ...getHighlightStyles('GF-56'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-36',
        <g id="GF-36" transform="matrix(0.12,0,0,0.12,0,-139.84)">
          <path
            d="M7466,4064L7492,4039L7504,4051L7638,3916L7437,3752L7208,3981L7221,3994L7170,4045L7157,4032L6886,4303L7103,4424L7113,4415L7126,4430L7478,4077L7466,4064"
            style={{
              fill: getUnitFillColor('GF-36'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-36') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-36') ? 9 : 7,
              ...getHighlightStyles('GF-36'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-08',
        <g id="GF-08" transform="matrix(0.12,0,0,0.12,0,13.64)">
          <path
            d="M2362,3613L2362,3637L2418,3637L2418,3650L2749,3650L2749,3282L2732,3265L2721,3276L2697,3253L2685,3266L2362,3266L2362,3585L2378,3585L2378,3613L2362,3613"
            style={{
              fill: getUnitFillColor('GF-08'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-08') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-08') ? 9 : 7,
              ...getHighlightStyles('GF-08'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-03',
        <g id="GF-03" transform="matrix(0.12,0,0,0.12,0,294.56)">
          <path
            d="M497,2474L497,2435L507,2435L507,2368L486,2368L486,2088L983,2088L983,2296L942,2296L942,2338L852,2338L852,2474L497,2474"
            style={{
              fill: getUnitFillColor('GF-03'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-03') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-03') ? 9 : 7,
              ...getHighlightStyles('GF-03'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-18',
        <g id="GF-18" transform="matrix(0.12,0,0,0.12,0,-412.36)">
          <path
            d="M2938,5835L2938,4970L2917,4970L2917,4903L2938,4903L2938,4859L2927,4859L2927,4820L2938,4820L2938,4652L2944,4652L2944,4618L2574,4618L2608,5552L2891,5835L2938,5835"
            style={{
              fill: getUnitFillColor('GF-18'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-18') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-18') ? 9 : 7,
              ...getHighlightStyles('GF-18'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-27A',
        <g id="GFT-27A" transform="matrix(0,-0.12,-0.12,0,1334.76,790.64)">
          <path
            d="M5324,5600L5408,5600L5371,5951L5287,5951L5324,5600"
            style={{
              fill: getUnitFillColor('GFT-27A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-27A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-27A') ? 9 : 7,
              ...getHighlightStyles('GFT-27A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-33',
        <g id="GFT-33" transform="matrix(0.12,0,0,0.12,0,-504.88)">
          <path
            d="M5584,5467L5584,5383L5955,5344L6432,5821L6373,5880L5924,5431L5584,5467"
            style={{
              fill: getUnitFillColor('GFT-33'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-33') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-33') ? 9 : 7,
              ...getHighlightStyles('GFT-33'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-18',
        <g id="GFT-18" transform="matrix(0.12,0,0,0.12,0,-290.56)">
          <path
            d="M2734,4873L2764,4873L2764,4901L2891,4901L2891,4820L2608,4537L2608,4693L2734,4822L2734,4873"
            style={{
              fill: getUnitFillColor('GFT-18'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-18') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-18') ? 9 : 7,
              ...getHighlightStyles('GFT-18'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-19',
        <g id="GF-19" transform="matrix(0.12,0,0,0.12,0,-359.8)">
          <path
            d="M2977,5397L3266,5397L3266,5201L3257,5201L3257,5179L3266,5179L3266,4618L2938,4618L2938,5382L2977,5382L2977,5397"
            style={{
              fill: getUnitFillColor('GF-19'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-19') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-19') ? 9 : 7,
              ...getHighlightStyles('GF-19'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-25',
        <g id="GF-25" transform="matrix(0.12,0,0,0.12,0,-194.8)">
          <path
            d="M4112,4446L4290,4446L4318,4418L4318,4222L4290,4194L4112,4194L4086,4222L4085,4418L4112,4446"
            style={{
              fill: getUnitFillColor('GF-25'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-25') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-25') ? 9 : 7,
              ...getHighlightStyles('GF-25'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-14D',
        <g id="GF-14D" transform="matrix(0.12,0,0,0.12,0,3.8)">
          <path
            d="M1275,3330L1275,3566L1159,3566L1159,3655L1375,3655L1375,3634L1440,3634L1440,3655L1626,3655L1626,3344L1275,3330"
            style={{
              fill: getUnitFillColor('GF-14D'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-14D') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-14D') ? 9 : 7,
              ...getHighlightStyles('GF-14D'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-20',
        <g id="GF-20" transform="matrix(0.12,0,0,0.12,0,-412.36)">
          <path
            d="M3266,5835L3782,5835L3782,5219L3956,5219L3956,5143L3928,5143L3928,5076L3945,5076L3945,5038L3956,5038L3956,4694L3962,4694L3962,4640L3883,4618L3265,4618L3266,5056L3266,5617L3282,5617L3282,5644L3266,5644L3266,5835"
            style={{
              fill: getUnitFillColor('GF-20'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-20') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-20') ? 9 : 7,
              ...getHighlightStyles('GF-20'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-05',
        <g id="GF-05" transform="matrix(0.12,0,0,0.12,0,225.32)">
          <path
            d="M692,2474L692,2545L486,2545L486,2665L983,2665L983,2474L692,2474"
            style={{
              fill: getUnitFillColor('GF-05'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-05') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-05') ? 9 : 7,
              ...getHighlightStyles('GF-05'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-61',
        <g id="GF-61" transform="matrix(0.12,0,0,0.12,0,428.12)">
          <path
            d="M5264,2185L5487,2185L5487,2141L5559,2141L5559,1421L5569,1381L5083,1264L5073,1305L5073,2007L5264,2007L5264,2185"
            style={{
              fill: getUnitFillColor('GF-61'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-61') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-61') ? 9 : 7,
              ...getHighlightStyles('GF-61'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-14D-B',
        <g id="GF-14D-B" transform="matrix(0.12,0,0,0.12,0,-7.48)">
          <path
            d="M1159,3660L1275,3660L1275,3424L1159,3419L1159,3660"
            style={{
              fill: getUnitFillColor('GF-14D-B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-14D-B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-14D-B') ? 9 : 7,
              ...getHighlightStyles('GF-14D-B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-13',
        <g id="GF-13" transform="matrix(0.12,0,0,0.12,0,42.8)">
          <path
            d="M3851,3155L3851,2745L3847,2745L3847,2699L4407,2699L4561,2882L4561,2945L4557,2949L4541,2949L4541,2968L4545,2968L4545,3007L4557,3007L4557,3528L4278,3961L3849,3961L3849,3928L3863,3928L3863,3889L3856,3889L3856,3838L3851,3838L3851,3513L4227,3513L4227,3155L3851,3155"
            style={{
              fill: getUnitFillColor('GF-13'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-13') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-13') ? 9 : 7,
              ...getHighlightStyles('GF-13'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-38',
        <g id="GF-38" transform="matrix(0.12,0,0,0.12,0,-6.88)">
          <path
            d="M7257,3620L7633,3864L8006,3720L8107,3367L7961,3218L7784,3393L7746,3354L7725,3375L7627,3277L7648,3256L7602,3210L7256,3556L7262,3561L7235,3589L7265,3608L7257,3620"
            style={{
              fill: getUnitFillColor('GF-38'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-38') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-38') ? 9 : 7,
              ...getHighlightStyles('GF-38'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-14B',
        <g id="GF-14B" transform="matrix(0.12,0,0,0.12,0,113.48)">
          <path
            d="M1313,3263L1509,3226L1473,2944L1577,2944L1558,2808L1439,2808L1439,2830L1372,2830L1372,2808L1261,2808L1313,3263"
            style={{
              fill: getUnitFillColor('GF-14B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-14B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-14B') ? 9 : 7,
              ...getHighlightStyles('GF-14B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-21',
        <g id="GF-21" transform="matrix(0.12,0,0,0.12,0,-340.24)">
          <path
            d="M3782,5234L3980,5233L3980,5220L4020,5220L4020,4641L3956,4641L3956,4618L3782,4618L3782,5234"
            style={{
              fill: getUnitFillColor('GF-21'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-21') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-21') ? 9 : 7,
              ...getHighlightStyles('GF-21'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-24',
        <g id="GF-24" transform="matrix(0.12,0,0,0.12,0,-407.92)">
          <path
            d="M4298,5798L4298,5620L4319,5620L4319,5567L4298,5567L4298,5183L4326,5183L4326,5121L4298,5121L4298,5102L4305,5102L4305,4837L4081,4837L4081,4817L4023,4817L4023,4657L4017,4657L4017,4618L4588,4772L4588,5074L4574,5074L4574,5113L4588,5113L4588,5602L4577,5602L4577,5618L4588,5618L4588,5623L4414,5798L4298,5798"
            style={{
              fill: getUnitFillColor('GF-24'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-24') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-24') ? 9 : 7,
              ...getHighlightStyles('GF-24'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-14E',
        <g id="GF-14E" transform="matrix(0.12,0,0,0.12,0,112.76)">
          <path
            d="M1563,2845L1577,2950L1473,2950L1509,3232L1677,3198L1630,2845L1563,2845"
            style={{
              fill: getUnitFillColor('GF-14E'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-14E') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-14E') ? 9 : 7,
              ...getHighlightStyles('GF-14E'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-58',
        <g id="GF-58" transform="matrix(0.12,0,0,0.12,0,444.8)">
          <path
            d="M6490,1463L6483,1492L6483,1847L6677,1847L6677,1551L6687,1510L6490,1463"
            style={{
              fill: getUnitFillColor('GF-58'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-58') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-58') ? 9 : 7,
              ...getHighlightStyles('GF-58'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-27',
        <g id="GF-27" transform="matrix(0.12,0,0,0.12,0,-379.72)">
          <path
            d="M5036,5464L5039,5451L5077,5460L5081,5444L5081,5330L5172,5330L5172,4717L4782,4717L4782,5404L5036,5464"
            style={{
              fill: getUnitFillColor('GF-27'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-27') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-27') ? 9 : 7,
              ...getHighlightStyles('GF-27'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-28A',
        <g id="GF-28A" transform="matrix(0.12,0,0,0.12,0,-318.52)">
          <path
            d="M5331,5025L5503,5067L5503,5001L5499,5001L5499,4680L5493,4680L5493,4635L5499,4635L5499,4604L5331,4604L5331,5025"
            style={{
              fill: getUnitFillColor('GF-28A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-28A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-28A') ? 9 : 7,
              ...getHighlightStyles('GF-28A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-40',
        <g id="GF-40" transform="matrix(0.12,0,0,0.12,0,193.52)">
          <path
            d="M6572,3131L7042,3244L7059,3227L7020,3188L7036,3172L7090,3225L7190,3125L7145,3080L7161,3065L7192,3096L7212,3075L7189,2719L6629,2160L6621,2167L6615,2161L6362,2405L6362,2521L6512,2521L6512,2499L6552,2499L6552,2582L6564,2582L6564,2621L6552,2621L6552,2862L6557,2862L6557,2907L6566,2907L6566,2920L6722,2920L6722,2962L6703,2962L6704,3044L6572,3044L6572,3131"
            style={{
              fill: getUnitFillColor('GF-40'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-40') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-40') ? 9 : 7,
              ...getHighlightStyles('GF-40'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-63',
        <g id="GF-63" transform="matrix(0.12,0,0,0.12,0,401.6)">
          <path
            d="M4279,1549L4279,1532L3785,1449L3780,1478L3782,1963L3544,1963L3544,1972L3524,1972L3524,2221L3974,2221L3974,2209L4013,2209L4013,2199L4081,2199L4081,2221L4298,2221L4298,1549L4279,1549"
            style={{
              fill: getUnitFillColor('GF-63'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-63') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-63') ? 9 : 7,
              ...getHighlightStyles('GF-63'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-62',
        <g id="GF-62" transform="matrix(0.12,0,0,0.12,0,404.12)">
          <path
            d="M4317,1512L5017,1449L5082,1465L5073,1505L5073,2200L4664,2200L4664,2178L4595,2178L4595,2200L4298,2200L4298,1527L4317,1527L4317,1512"
            style={{
              fill: getUnitFillColor('GF-62'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-62') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-62') ? 9 : 7,
              ...getHighlightStyles('GF-62'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-15',
        <g id="GFT-15" transform="matrix(0.12,0,0,0.12,0,-145.84)">
          <path
            d="M1713,4264L1872,4264L1949,4012L1803,3968L1713,4264"
            style={{
              fill: getUnitFillColor('GFT-15'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-15') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-15') ? 9 : 7,
              ...getHighlightStyles('GFT-15'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-16A',
        <g id="GFT-16A" transform="matrix(0.12,0,0,0.12,0,-223)">
          <path
            d="M1808,4595L1950,4639L1998,4483L1751,4236L1692,4295L1851,4454L1808,4595"
            style={{
              fill: getUnitFillColor('GFT-16A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-16A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-16A') ? 9 : 7,
              ...getHighlightStyles('GFT-16A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-15A',
        <g id="GFT-15A" transform="matrix(0.12,0,0,0.12,0,-157.48)">
          <path
            d="M1056,4361L861,4114L917,3968L851,3968L792,4125L978,4361L1056,4361"
            style={{
              fill: getUnitFillColor('GFT-15A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-15A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-15A') ? 9 : 7,
              ...getHighlightStyles('GFT-15A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-16A',
        <g id="GF-16A" transform="matrix(0.12,0,0,0.12,0,-221.68)">
          <path
            d="M1340,4491L1283,4491L1283,4530L1300,4530L1300,4574L1695,4574L1695,4554L1725,4554L1725,4574L1750,4574L1795,4588L1800,4572L1811,4576L1851,4443L1685,4276L1541,4421L1468,4454L1441,4427L1376,4491L1340,4491"
            style={{
              fill: getUnitFillColor('GF-16A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-16A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-16A') ? 9 : 7,
              ...getHighlightStyles('GF-16A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-16',
        <g id="GF-16" transform="matrix(0.12,0,0,0.12,0,-289.6)">
          <path
            d="M1300,5057L1376,5057L1441,4993L1468,5020L1541,4987L1685,4842L1216,4373L1167,4411L959,4957L996,4957L996,4952L1272,4952L1272,4990L1300,4990L1300,5057"
            style={{
              fill: getUnitFillColor('GF-16'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-16') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-16') ? 9 : 7,
              ...getHighlightStyles('GF-16'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-15',
        <g id="GF-15" transform="matrix(0.12,0,0,0.12,0,-148.96)">
          <path
            d="M1300,4029L1300,4290L1713,4290L1806,3986L1750,3968L1725,3968L1725,3989L1695,3989L1695,3968L1339,3968L1339,4029L1300,4029"
            style={{
              fill: getUnitFillColor('GF-15'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-15') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-15') ? 9 : 7,
              ...getHighlightStyles('GF-15'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-15A',
        <g id="GF-15A" transform="matrix(0.12,0,0,0.12,0,-157.48)">
          <path
            d="M1196,4100L1196,4040L1060,4040L1060,4057L996,4057L996,4040L938,4040L938,3968L917,3968L861,4114L1056,4361L1300,4361L1300,4100L1196,4100"
            style={{
              fill: getUnitFillColor('GF-15A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-15A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-15A') ? 9 : 7,
              ...getHighlightStyles('GF-15A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-28B',
        <g id="GF-28B" transform="matrix(0.12,0,0,0.12,0,-323.56)">
          <path
            d="M5074,5006L5331,5067L5331,4646L5172,4646L5172,4862L5094,4862L5094,4915L5081,4915L5081,4976L5074,5006"
            style={{
              fill: getUnitFillColor('GF-28B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-28B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-28B') ? 9 : 7,
              ...getHighlightStyles('GF-28B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-34',
        <g id="GF-34" transform="matrix(0.12,0,0,0.12,0,-232)">
          <path
            d="M6637,4743L6770,4823L7280,4312L7017,4127L6868,4218L6741,4399L6586,4554L6637,4743"
            style={{
              fill: getUnitFillColor('GF-34'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-34') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-34') ? 9 : 7,
              ...getHighlightStyles('GF-34'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-35',
        <g id="GF-35" transform="matrix(0.12,0,0,0.12,0,-180.04)">
          <path
            d="M6770,4390L6886,4638L7157,4367L7170,4380L7221,4329L7208,4316L7437,4087L7280,3879L6770,4389"
            style={{
              fill: getUnitFillColor('GF-35'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-35') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-35') ? 9 : 7,
              ...getHighlightStyles('GF-35'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-47',
        <g id="GF-47" transform="matrix(0.12,0,0,0.12,0,30.56)">
          <path
            d="M4816,3265L4830,3265L4830,3305L4816,3305L4816,3685L5146,4066L5256,4066L5256,4013L5339,4013L5339,4030L5409,4030L5409,3931L5515,3931L5515,3687L5493,3687L5493,3608L5139,3608L5139,3479L5119,3479L5119,3429L5139,3429L5139,3256L5515,3256L5515,3244L5493,3244L5493,3171L5515,3171L5515,3095L5502,3095L5502,3079L5515,3079L5515,2967L5509,2967L5509,2923L5515,2923L5515,2891L5503,2891L5503,2852L5517,2852L5517,2809L5049,2696L4812,2985L4812,3106L4816,3106L4816,3265"
            style={{
              fill: getUnitFillColor('GF-47'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-47') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-47') ? 9 : 7,
              ...getHighlightStyles('GF-47'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-42',
        <g id="GF-42" transform="matrix(0.12,0,0,0.12,0,79.88)">
          <path
            d="M5919,3467L6024,3467L6024,3446L6096,3446L6096,3467L6362,3467L6362,3352L6615,3108L6609,3102L6617,3095L6407,2884L6157,3133L5931,3133L5931,3172L5919,3172L5919,3467"
            style={{
              fill: getUnitFillColor('GF-42'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-42') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-42') ? 9 : 7,
              ...getHighlightStyles('GF-42'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-60',
        <g id="GF-60" transform="matrix(0.12,0,0,0.12,0,438.32)">
          <path
            d="M5604,1318L5566,1309L5565,1309L5559,1336L5559,1809L5584,1809L5584,1825L5559,1825L5559,2037L5632,2037L5632,2059L6039,2059L6039,1440L6046,1410L5607,1305L5604,1318"
            style={{
              fill: getUnitFillColor('GF-60'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-60') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-60') ? 9 : 7,
              ...getHighlightStyles('GF-60'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-70',
        <g id="GF-70" transform="matrix(0.12,0,0,0.12,0,388.52)">
          <path
            d="M2468,2253L2492,2253L2492,1527L2471,1527L2471,1513L1979,1513L1979,1970L2071,1970L2071,2244L2137,2244L2137,2266L2468,2266L2468,2253"
            style={{
              fill: getUnitFillColor('GF-70'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-70') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-70') ? 9 : 7,
              ...getHighlightStyles('GF-70'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-55',
        <g id="GF-55" transform="matrix(0.12,0,0,0.12,0,419.96)">
          <path
            d="M7824,1510L7841,1552L7841,2116L7913,2116L7913,2105L7960,2105L7960,2116L8517,2116L8517,2093L8584,2093L8584,2116L8684,2116L8762,2038L8362,1638L8349,1651L8316,1618L8258,1676L8196,1614L8254,1556L8152,1454L8155,1451L8105,1401L7824,1510"
            style={{
              fill: getUnitFillColor('GF-55'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-55') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-55') ? 9 : 7,
              ...getHighlightStyles('GF-55'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-04',
        <g id="GF-04" transform="matrix(0.12,0,0,0.12,0,112.52)">
          <path
            d="M3425,2901L3425,2834L3447,2834L3447,2699L3007,2699L3007,3380L3782,3380L3782,3303L3778,3303L3778,3258L3782,3258L3782,3163L3685,3163L3685,3198L3565,3198L3565,3163L3524,3163L3524,2958L3447,2958L3447,2901L3425,2901"
            style={{
              fill: getUnitFillColor('GF-04'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-04') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-04') ? 9 : 7,
              ...getHighlightStyles('GF-04'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-33',
        <g id="GF-33" transform="matrix(0.12,0,0,0.12,0,-455.92)">
          <path
            d="M5847,5659L5923,5659L5923,5774L5965,5793L6581,5793L6581,5782L6620,5782L6620,5793L6657,5793L6650,5749L5924,5023L5584,5059L5584,5103L5591,5103L5591,5209L5847,5209L5847,5221L5867,5221L5867,5249L5847,5249L5847,5323L5867,5323L5867,5351L5847,5351L5847,5659"
            style={{
              fill: getUnitFillColor('GF-33'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-33') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-33') ? 9 : 7,
              ...getHighlightStyles('GF-33'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-53B',
        <g id="GF-53B" transform="matrix(0.12,0,0,0.12,0,338.72)">
          <path
            d="M8161,2024L8205,2066L8215,2056L8226,2068L8219,2076L8505,2360L8520,2344L8575,2399L8742,2232L8338,1828L8263,1795L8161,2024"
            style={{
              fill: getUnitFillColor('GF-53B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-53B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-53B') ? 9 : 7,
              ...getHighlightStyles('GF-53B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-53A',
        <g id="GF-53A" transform="matrix(0.12,0,0,0.12,0,280.4)">
          <path
            d="M8618,2594L8806,2406L8681,2281L8634,2328L8425,2119L8351,2086L8263,2281L8338,2314L8618,2594"
            style={{
              fill: getUnitFillColor('GF-53A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-53A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-53A') ? 9 : 7,
              ...getHighlightStyles('GF-53A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-17',
        <g id="GF-17" transform="matrix(0.12,0,0,0.12,0,-380.32)">
          <path
            d="M2231,5475L1985,5135L1985,5123L1987,5123L1987,4862L1976,4862L1922,4645L1810,4673L1580,4850L1593,4866L1566,4886L1553,4870L1433,4962L1802,5331L1812,5322L1840,5349L1830,5359L2012,5541L2231,5475"
            style={{
              fill: getUnitFillColor('GF-17'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-17') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-17') ? 9 : 7,
              ...getHighlightStyles('GF-17'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-17A',
        <g id="GF-17A" transform="matrix(0.12,0,0,0.12,0,-396.64)">
          <path
            d="M2482,5535L2203,4711L1922,4781L1976,4998L2045,4998L2045,5021L2069,5021L2069,5258L2045,5258L2045,5259L1985,5259L1985,5271L2231,5611L2482,5535"
            style={{
              fill: getUnitFillColor('GF-17A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-17A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-17A') ? 9 : 7,
              ...getHighlightStyles('GF-17A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-49',
        <g id="GF-49" transform="matrix(0.12,0,0,0.12,0,229.04)">
          <path
            d="M5521,2582L6486,2814L6486,2748L6473,2748L6473,2734L6483,2734L6483,2611L6479,2611L6479,2566L6483,2566L6483,2322L6416,2322L6416,2294L5953,2294L5953,2305L5914,2305L5914,2294L5515,2294L5515,2551L5511,2566L5524,2569L5521,2582"
            style={{
              fill: getUnitFillColor('GF-49'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-49') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-49') ? 9 : 7,
              ...getHighlightStyles('GF-49'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-58',
        <g id="GFT-58" transform="matrix(0.116798,0.0275376,0.0275376,-0.116798,-36.7688,658.137)">
          <path
            d="M6307.74,1991.46L6560.49,1991.46L6561.49,2174.57L6308.52,2175.55L6307.74,1991.46"
            style={{
              fill: getUnitFillColor('GFT-58'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-58') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-58') ? 9 : 7,
              ...getHighlightStyles('GFT-58'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-27A',
        <g id="GF-27A" transform="matrix(0.12,0,0,0.12,0,-503.92)">
          <path
            d="M4782,5752L5172,5752L5172,5693L5517,5693L5517,5503L5523,5503L5523,5464L4782,5542L4782,5752"
            style={{
              fill: getUnitFillColor('GF-27A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-27A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-27A') ? 9 : 7,
              ...getHighlightStyles('GF-27A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-31',
        <g id="GF-31" transform="matrix(0.12,0,0,0.12,0,-283.48)">
          <path
            d="M6050,4906L6260,4956L6267,4928L6267,4423L6184,4423L6184,4444L6117,4444L6117,4423L6057,4423L6057,4876L6050,4906"
            style={{
              fill: getUnitFillColor('GF-31'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-31') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-31') ? 9 : 7,
              ...getHighlightStyles('GF-31'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-32',
        <g id="GF-32" transform="matrix(0.12,0,0,0.12,0,-283.24)">
          <path
            d="M6260,4954L6267,4956L6473,4801L6473,4442L6406,4442L6406,4421L6267,4421L6267,4926L6260,4954"
            style={{
              fill: getUnitFillColor('GF-32'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-32') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-32') ? 9 : 7,
              ...getHighlightStyles('GF-32'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-47A',
        <g id="GF-47A" transform="matrix(0.12,0,0,0.12,0,198.8)">
          <path
            d="M5146,2664L5256,2664L5256,2611L5339,2611L5339,2628L5409,2628L5409,2529L5515,2529L5515,2803L5508,2831L5232,2765L5146,2664"
            style={{
              fill: getUnitFillColor('GF-47A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-47A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-47A') ? 9 : 7,
              ...getHighlightStyles('GF-47A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-14A',
        <g id="GF-14A" transform="matrix(0.12,0,0,0.12,0,93.2)">
          <path
            d="M1626,2886L1626,2976L1675,3347L1713,3340L1715,3354L2060,3286L2023,2996L2008,2998L1971,2998L1971,3015L1954,3015L1954,2980L1824,2980L1824,2886L1626,2886"
            style={{
              fill: getUnitFillColor('GF-14A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-14A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-14A') ? 9 : 7,
              ...getHighlightStyles('GF-14A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-69',
        <g id="GF-69" transform="matrix(0.12,0,0,0.12,0,388.52)">
          <path
            d="M2512,1527L2493,1527L2493,2266L2645,2266L2645,2255L2684,2255L2684,2245L2751,2245L2751,2266L2936,2266L2936,2222L3269,2222L3269,2010L3191,2010L3191,1948L3009,1948L3009,1832L3267,1832L3267,1513L2512,1513L2512,1527"
            style={{
              fill: getUnitFillColor('GF-69'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-69') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-69') ? 9 : 7,
              ...getHighlightStyles('GF-69'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-54',
        <g id="GF-54" transform="matrix(0.12,0,0,0.12,0,305.84)">
          <path
            d="M8425,1907L8363,1879L8379,1844L8367,1838L8506,1527L8679,1593L8681,1688L9383,2390L9324,2449L9314,2439L9299,2455L9308,2464L9196,2575L9145,2524L9129,2540L9041,2452L9052,2440L9039,2426L8987,2478L8999,2491L8862,2629L8845,2611L8798,2659L8945,2806L8898,2853L8890,2845L8863,2873L8871,2881L8811,2941L8559,2689L8742,2506L8618,2382L8806,2194L8681,2069L8634,2116L8425,1907"
            style={{
              fill: getUnitFillColor('GF-54'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-54') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-54') ? 9 : 7,
              ...getHighlightStyles('GF-54'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-54',
        <g id="GFT-54" transform="matrix(0.12,0,0,0.12,0,177.8)">
          <path
            d="M8226,2885L8351,2941L8506,2594L8341,2627L8226,2885L8351,2941"
            style={{
              fill: getUnitFillColor('GFT-54'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-54') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-54') ? 9 : 7,
              ...getHighlightStyles('GFT-54'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-14F',
        <g id="GF-14F" transform="matrix(0.12,0,0,0.12,0,13.88)">
          <path
            d="M1940,3641L2005,3641L2005,3591L2019,3591L2019,3524L2017,3524L2017,3499L2000,3365L1897,3271L1626,3260L1626,3547L1824,3547L1824,3641L1940,3641"
            style={{
              fill: getUnitFillColor('GF-14F'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-14F') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-14F') ? 9 : 7,
              ...getHighlightStyles('GF-14F'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-06',
        <g id="GF-06" transform="matrix(0.12,0,0,0.12,0,112.52)">
          <path
            d="M2418,2826L2418,2834L2375,2834L2375,2856L2364,2856L2364,3251L2493,3380L2730,3380L2730,3366L2768,3366L2768,3380L3007,3380L3007,2725L2941,2725L2941,2699L2749,2699L2749,2826L2418,2826"
            style={{
              fill: getUnitFillColor('GF-06'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-06') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-06') ? 9 : 7,
              ...getHighlightStyles('GF-06'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-10',
        <g id="GF-10" transform="matrix(0.12,0,0,0.12,0,-38.8)">
          <path
            d="M3550,3894L3522,3894L3522,3379L3774,3379L3773,3436L3778,3436L3778,3491L3782,3491L3782,3690L3771,3690L3771,3712L3782,3712L3782,3961L3550,3961L3550,3894L3522,3894L3522,3379"
            style={{
              fill: getUnitFillColor('GF-10'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-10') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-10') ? 9 : 7,
              ...getHighlightStyles('GF-10'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-09',
        <g id="GF-09" transform="matrix(0.12,0,0,0.12,0,-46.84)">
          <path
            d="M3201,3949L3240,3949L3240,3961L3447,3961L3447,3936L3522,3936L3522,3446L3201,3446L3201,3949"
            style={{
              fill: getUnitFillColor('GF-09'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-09') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-09') ? 9 : 7,
              ...getHighlightStyles('GF-09'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-08A',
        <g id="GF-08A" transform="matrix(0.12,0,0,0.12,0,-38.92)">
          <path
            d="M3016,3380L2869,3520L2892,3542L2883,3552L2945,3612L2793,3764L2749,3720L2749,3961L2912,3961L2912,3895L3201,3895L3201,3394L3162,3394L3162,3380L3016,3380"
            style={{
              fill: getUnitFillColor('GF-08A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-08A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-08A') ? 9 : 7,
              ...getHighlightStyles('GF-08A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-23',
        <g id="GF-23" transform="matrix(0.12,0,0,0.12,0,-340.24)">
          <path
            d="M4020,5233L4298,5234L4298,4619L4142,4618L4142,4641L4081,4641L4081,4618L4020,4618L4020,4780L4052,4780L4052,4796L4020,4796L4020,5233"
            style={{
              fill: getUnitFillColor('GF-23'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-23') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-23') ? 9 : 7,
              ...getHighlightStyles('GF-23'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-45',
        <g id="GF-45" transform="matrix(0.12,0,0,0.12,0,-24.64)">
          <path
            d="M5594,3367L5601,3339L5601,3329L5585,3329L5585,3285L5860,3351L5848,3401L5848,3804L5750,3804L5750,3937L5587,3937L5587,3894L5610,3894L5610,3853L5587,3853L5587,3568L5603,3568L5603,3539L5587,3539L5587,3449L5581,3449L5581,3428L5587,3428L5587,3383L5580,3383L5580,3367L5594,3367"
            style={{
              fill: getUnitFillColor('GF-45'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-45') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-45') ? 9 : 7,
              ...getHighlightStyles('GF-45'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-02',
        <g id="GF-02" transform="matrix(0.12,0,0,0.12,0,365.12)">
          <path
            d="M763,2266L1121,2266L1121,2008L1200,2008L1200,1708L983,1708L983,1750L852,1750L852,2133L763,2133L763,2266"
            style={{
              fill: getUnitFillColor('GF-02'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-02') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-02') ? 9 : 7,
              ...getHighlightStyles('GF-02'),
            }}
          />
        </g>
      )}
      <g transform="matrix(0.12,0,0,0.12,0,153.08)">
        <g id="GF-14B_Unit1">
          <path
            d="M625,2920L692,2920L692,3001L983,3001L983,2998L1139,2965L1114,2741L625,2740L625,2920"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      {renderUnitWithTooltip(
        'GF-07',
        <g id="GF-07" transform="matrix(0.12,0,0,0.12,0,41.12)">
          <path
            d="M1067,3279L1067,3207L933,3207L933,3005L799,3000L520,3279L436,3673L478,3673L478,3647L570,3647L570,3673L625,3673L1114,3674L1092,3487L1092,3279L1067,3279"
            style={{
              fill: getUnitFillColor('GF-07'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-07') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-07') ? 9 : 7,
              ...getHighlightStyles('GF-07'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GF-07A',
        <g id="GF-07A" transform="matrix(0.12,0,0,0.12,0,-14.32)">
          <path
            d="M933,3669L1092,3669L1092,3642L1081,3642L1081,3603L1092,3603L1092,3474L933,3467L933,3669"
            style={{
              fill: getUnitFillColor('GF-07A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-07A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-07A') ? 9 : 7,
              ...getHighlightStyles('GF-07A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-07',
        <g
          id="GFT-07"
          transform="matrix(0.0846121,-0.0850928,-0.0850928,-0.0846121,325.643,770.152)"
        >
          <path
            d="M553.462,3526.88L803.071,3526.88L803.268,3596.18L470.22,3596.41L470.027,3528.53"
            style={{
              fill: getUnitFillColor('GFT-07'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-07') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-07') ? 9 : 7,
              ...getHighlightStyles('GFT-07'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-17A',
        <g id="GFT-17A" transform="matrix(0.0697486,0.097648,0.097648,-0.0697486,-339.87,376.111)">
          <path
            d="M2268.7,4601.75L2406.34,4601.75L2463.41,4771.12L2352.74,4850.17L2268.12,4600.93"
            style={{
              fill: getUnitFillColor('GFT-17A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-17A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-17A') ? 9 : 7,
              ...getHighlightStyles('GFT-17A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'GFT-14E',
        <g id="GFT-14E" transform="matrix(0.12,0,0,0.12,0,230.24)">
          <path
            d="M1114,2699L1579,2699L1470,2399L1114,2464L1114,2699"
            style={{
              fill: getUnitFillColor('GFT-14E'),
              fillRule: 'nonzero',
              stroke: isHighlighted('GFT-14E') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GFT-14E') ? 9 : 7,
              ...getHighlightStyles('GFT-14E'),
            }}
          />
        </g>
      )}
      <g id="UNIT_LABELS">
        <g transform="matrix(1,0,0,1,27.394,-1.22903)">
          <g transform="matrix(6.516,0,0,6.516,721.306,274.52)" />
          <text
            x="702.84px"
            y="274.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-31'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,51.6635,-1.22903)">
          <g transform="matrix(6.516,0,0,6.516,721.306,274.04)" />
          <text
            x="702.84px"
            y="274.04px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-32'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,75.6703,-1.22903)">
          <g transform="matrix(6.516,0,0,6.516,726.012,273.92)" />
          <text
            x="702.84px"
            y="273.92px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-32A'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL">
        <g transform="matrix(1,0,0,1,-9.50225,4.90237)">
          <g transform="matrix(6.516,0,0,6.516,345.347,614.84)" />
          <text
            x="326.88px"
            y="614.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-69'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,5.26237)">
          <g transform="matrix(6.516,0,0,6.516,126.828,614.48)" />
          <text
            x="108.36px"
            y="614.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-02'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-3.06159,5.07347)">
          <g transform="matrix(6.516,0,0,6.516,907.907,657.44)" />
          <text
            x="889.44px"
            y="657.44px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-56'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-3.94142,8.16442)">
          <g transform="matrix(6.516,0,0,6.516,989.027,638.36)" />
          <text
            x="970.56px"
            y="638.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-55'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,760.307,662.84)" />
        <text
          x="741.84px"
          y="662.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-59'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,835.907,671.48)" />
        <text
          x="817.44px"
          y="671.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-57'}
        </text>
        <g transform="matrix(1,0,0,1,-0.00256586,5.74237)">
          <g transform="matrix(6.516,0,0,6.516,435.467,614)" />
          <text
            x="417px"
            y="614px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-64'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.00256586,-2.89763)">
          <g transform="matrix(6.516,0,0,6.516,489.467,622.64)" />
          <text
            x="471px"
            y="622.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-63'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.00256586,-3.85763)">
          <g transform="matrix(6.516,0,0,6.516,571.907,623.6)" />
          <text
            x="553.44px"
            y="623.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-62'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,834.707,306.68)" />
        <text
          x="816.24px"
          y="306.68px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-34'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,933.347,415.76)" />
        <text
          x="914.88px"
          y="415.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-38'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,755.027,469.16)" />
        <text
          x="736.56px"
          y="469.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-42'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,834.467,521.72)" />
        <text
          x="816px"
          y="521.72px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-40'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,733.187,528.44)" />
        <text
          x="714.72px"
          y="528.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-49'}
        </text>
        <g transform="matrix(1,0,0,1,-5.56422,7.31375)">
          <g transform="matrix(6.516,0,0,6.516,403.427,479.6)" />
          <text
            x="384.96px"
            y="479.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-04'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-1.87326,12.0983)">
          <g transform="matrix(6.516,0,0,6.516,412.787,398.6)" />
          <text
            x="394.32px"
            y="398.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-09'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.0474196,3.69832)">
          <g transform="matrix(6.516,0,0,6.516,374.532,407)" />
          <text
            x="351.36px"
            y="407px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-08A'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,532.427,436.52)" />
        <text
          x="513.96px"
          y="436.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-13'}
        </text>
        <g transform="matrix(1,0,0,1,-2.2339,6.37194)">
          <g transform="matrix(6.516,0,0,6.516,316.067,426.8)" />
          <text
            x="297.6px"
            y="426.8px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-08'}
          </text>
        </g>
        <g transform="matrix(0.112437,0.993659,-0.993659,0.112437,600.158,277.657)">
          <g transform="matrix(6.516,0,0,6.516,161.047,477.44)" />
          <text
            x="137.88px"
            y="477.44px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-14C'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,108.959,444.8)" />
        <text
          x="88.68px"
          y="444.8px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF- 07'}
        </text>
        <g transform="matrix(0.133216,0.991087,-0.991087,0.133216,609.159,245.969)">
          <g transform="matrix(6.516,0,0,6.516,183.367,471.44)" />
          <text
            x="160.2px"
            y="471.44px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-14B'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-2.11797,0.445618)">
          <g transform="matrix(6.516,0,0,6.516,95.7473,563.84)" />
          <text
            x="77.28px"
            y="563.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-03'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-12.8884,6.29812)">
          <g transform="matrix(6.516,0,0,6.516,106.787,534.08)" />
          <text
            x="88.32px"
            y="534.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-05'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,1.11022,-0.509027)">
          <g transform="matrix(6.516,0,0,6.516,695.267,273.2)" />
          <text
            x="676.8px"
            y="273.2px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-30'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,741.467,200.6)" />
        <text
          x="723px"
          y="200.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-33'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,607.667,220.28)" />
        <text
          x="589.2px"
          y="220.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-27'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,622.332,174.44)" />
        <text
          x="599.16px"
          y="174.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-27A'}
        </text>
        <g transform="matrix(1,0,0,1,-9.82342,12.091)">
          <g transform="matrix(6.516,0,0,6.516,646.698,260.6)" />
          <text
            x="623.531px"
            y="260.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-28B'}
          </text>
        </g>
      </g>
      <g transform="matrix(1,0,0,1,-1.93226,1.26436)">
        <g id="_1A_UNIT_LABEL1">
          <g transform="matrix(6.516,0,0,6.516,230.538,426.08)" />
          <text
            x="208.091px"
            y="426.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-14F'}
          </text>
        </g>
      </g>
      <g transform="matrix(1,0,0,1,-1.74189,3.8313)">
        <g id="_1A_UNIT_LABEL2">
          <g transform="matrix(6.516,0,0,6.516,184.692,423.08)" />
          <text
            x="161.52px"
            y="423.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-14D'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL3">
        <g transform="matrix(-0.00813358,-0.999967,0.999967,-0.00813358,396.348,918.589)">
          <g transform="matrix(6.516,0,0,6.516,666.498,260.6)" />
          <text
            x="643.331px"
            y="260.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-28A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.0341289,-1.22903)">
          <g transform="matrix(6.516,0,0,6.516,726.012,273.92)" />
          <text
            x="702.84px"
            y="273.92px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-31A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,5.38237)">
          <g transform="matrix(6.516,0,0,6.516,279.827,614.36)" />
          <text
            x="261.36px"
            y="614.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-70'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,5.26237)">
          <g transform="matrix(6.516,0,0,6.516,165.587,614.48)" />
          <text
            x="147.12px"
            y="614.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-01'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,33.5234,5.26237)">
          <g transform="matrix(6.516,0,0,6.516,165.587,614.48)" />
          <text
            x="147.12px"
            y="614.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-73'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,64.6021,5.26237)">
          <g transform="matrix(6.516,0,0,6.516,165.587,614.48)" />
          <text
            x="147.12px"
            y="614.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-72'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.00256586,-14.2976)">
          <g transform="matrix(6.516,0,0,6.516,646.907,634.04)" />
          <text
            x="628.44px"
            y="634.04px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-61'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,704.879,643.16)" />
        <text
          x="684.6px"
          y="643.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF- 60'}
        </text>
        <g transform="matrix(0.00287417,0.999996,-0.999996,0.00287417,1431.11,-145.101)">
          <g transform="matrix(6.516,0,0,6.516,798.227,645.32)" />
          <text
            x="779.76px"
            y="645.32px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-58'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-4.03758,2.24002)">
          <g transform="matrix(6.516,0,0,6.516,730.307,406.64)" />
          <text
            x="711.84px"
            y="406.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-44'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-126.894,34.097)">
          <g transform="matrix(6.516,0,0,6.516,730.307,406.64)" />
          <text
            x="711.84px"
            y="406.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-47'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.809353,2.24002)">
          <g transform="matrix(6.516,0,0,6.516,695.987,406.64)" />
          <text
            x="677.52px"
            y="406.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-45'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.195675,4.80398)">
          <g transform="matrix(6.516,0,0,6.516,330.827,482.36)" />
          <text
            x="312.36px"
            y="482.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-06'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.274148,11.3783)">
          <g transform="matrix(6.516,0,0,6.516,447.467,399.32)" />
          <text
            x="429px"
            y="399.32px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-10'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-2.80945,0.819692)">
          <g transform="matrix(6.516,0,0,6.516,233.903,470.84)" />
          <text
            x="210.731px"
            y="470.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-14A'}
          </text>
        </g>
        <g transform="matrix(0.134607,0.990899,-0.990899,0.134607,640.703,224.978)">
          <g transform="matrix(6.516,0,0,6.516,205.087,484.28)" />
          <text
            x="182.28px"
            y="484.28px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-14E'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,512.748,325.52)" />
        <text
          x="494.28px"
          y="325.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-25'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,860.507,327.92)" />
        <text
          x="842.04px"
          y="327.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-35'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,878.147,356.48)" />
        <text
          x="859.68px"
          y="356.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-36'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,899.507,376.16)" />
        <text
          x="881.04px"
          y="376.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-37'}
        </text>
        <g transform="matrix(1,0,0,1,14.0662,34.097)">
          <g transform="matrix(6.516,0,0,6.516,730.307,406.64)" />
          <text
            x="711.84px"
            y="406.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-43'}
          </text>
        </g>
      </g>
      <g transform="matrix(1,0,0,1,-9.10895,25.8823)">
        <g id="_1A_UNIT_LABEL4">
          <g transform="matrix(6.516,0,0,6.516,438.107,208.64)" />
          <text
            x="419.64px"
            y="208.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-20'}
          </text>
        </g>
      </g>
      <g transform="matrix(1,0,0,1,-5.23722,2.06954)">
        <g id="_1A_UNIT_LABEL5">
          <g transform="matrix(6.516,0,0,6.516,581.907,539.6)" />
          <text
            x="555.12px"
            y="539.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT'}
            <tspan x="567.786px 569.955px " y="539.6px 539.6px ">
              {'-6'}
            </tspan>
            {'1A'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL6">
        <g transform="matrix(1,0,0,1,5.30757,8.74262)">
          <g transform="matrix(6.516,0,0,6.516,1019.17,588.08)" />
          <text
            x="996px"
            y="588.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-53B'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,1082.63,567.44)" />
        <text
          x="1064.16px"
          y="567.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-54'}
        </text>
      </g>
      <g transform="matrix(1,0,0,1,9.18257,7.71868)">
        <g id="_1A_UNIT_LABEL7">
          <g transform="matrix(6.516,0,0,6.516,1032.13,562.4)" />
          <text
            x="1008.96px"
            y="562.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-53A'}
          </text>
        </g>
      </g>
      <g transform="matrix(1,0,0,1,-2.45062,3.34453)">
        <g id="_1A_UNIT_LABEL8">
          <g transform="matrix(6.516,0,0,6.516,225.947,222.56)" />
          <text
            x="207.48px"
            y="222.56px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-17'}
          </text>
        </g>
      </g>
      <g transform="matrix(1,0,0,1,-2.45062,-1.69547)">
        <g id="_1A_UNIT_LABEL9">
          <g transform="matrix(6.516,0,0,6.516,278.543,227.6)" />
          <text
            x="255.371px"
            y="227.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-17A'}
          </text>
        </g>
      </g>
      <g transform="matrix(1,0,0,1,-1.56578,1.33741)">
        <g id="_1A_UNIT_LABEL10">
          <g transform="matrix(6.516,0,0,6.516,657.012,524.6)" />
          <text
            x="633.84px"
            y="524.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-47A'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL11">
        <g transform="matrix(6.516,0,0,6.516,118.103,494.6)" />
        <text
          x="93.12px"
          y="494.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF- 07B'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL12">
        <g transform="matrix(1,0,0,1,-0.816797,-4.83774)">
          <g transform="matrix(6.516,0,0,6.516,381.107,239.36)" />
          <text
            x="362.64px"
            y="239.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-19'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-2.549,15.8023)">
          <g transform="matrix(6.516,0,0,6.516,544.667,218.72)" />
          <text
            x="526.2px"
            y="218.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-24'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.816797,-13.3577)">
          <g transform="matrix(6.516,0,0,6.516,508.907,247.88)" />
          <text
            x="490.44px"
            y="247.88px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-23'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.816797,26.9623)">
          <g transform="matrix(6.516,0,0,6.516,340.907,207.56)" />
          <text
            x="322.44px"
            y="207.56px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-18'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.816797,-12.9977)">
          <g transform="matrix(6.516,0,0,6.516,478.427,247.52)" />
          <text
            x="459.96px"
            y="247.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GF-21'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL13" />
      <g id="_1A_UNIT_LABEL14">
        <g transform="matrix(1,0,0,1,-8.87697,4.21074)">
          <g transform="matrix(6.516,0,0,6.516,180.519,537.68)" />
          <text
            x="153.72px"
            y="537.68px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT-'}
            <tspan x="168.923px " y="537.68px ">
              {'1'}
            </tspan>
            {'4E'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-1.24309,1.74269)">
          <g transform="matrix(6.516,0,0,6.516,785.54,594.08)" />
          <text
            x="761.28px"
            y="594.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT-'}
            <tspan x="776.48px " y="594.08px " />
            {'58'}
          </text>
        </g>
        <g transform="matrix(0.711265,0.702924,-0.702924,0.711265,278.83,-83.233)">
          <g transform="matrix(6.516,0,0,6.516,249.878,317.6)" />
          <text
            x="222.72px"
            y="317.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT-'}
            <tspan x="237.923px " y="317.6px ">
              {'1'}
            </tspan>
            {'6A'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,192.227,351.08)" />
        <text
          x="173.76px"
          y="351.08px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-15'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL15">
        <g transform="matrix(6.516,0,0,6.516,146.292,347.96)" />
        <text
          x="123.12px"
          y="347.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-15A'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,210.372,317.6)" />
        <text
          x="187.2px"
          y="317.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-16A'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,166.187,284.24)" />
        <text
          x="147.72px"
          y="284.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF-16'}
        </text>
        <g transform="matrix(0.619185,0.785245,-0.785245,0.619185,321.822,56.4424)">
          <g transform="matrix(5,0,0,5,108.436,350.475)" />
          <text
            x="87.6px"
            y="350.475px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'GFT-'}
            <tspan x="99.263px " y="350.475px ">
              {'1'}
            </tspan>
            {'5A'}
          </text>
        </g>
        <g transform="matrix(0.95781,-0.287401,0.287401,0.95781,-64.8098,92.5417)">
          <g transform="matrix(5,0,0,5,291.447,279.795)" />
          <text
            x="270.611px"
            y="279.795px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'GFT-'}
            <tspan x="282.275px " y="279.795px ">
              {'1'}
            </tspan>
            {'7A'}
          </text>
        </g>
        <g transform="matrix(0.709383,0.704823,-0.704823,0.709383,289.314,-154.291)">
          <g transform="matrix(6.516,0,0,6.516,343.823,281.48)" />
          <text
            x="321.371px"
            y="281.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT-'}
            <tspan x="336.574px " y="281.48px ">
              {'1'}
            </tspan>
            {'8'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL16">
        <g transform="matrix(1,0,0,1,-0.164765,0.41876)">
          <g transform="matrix(5,0,0,5,650.116,150.315)" />
          <text
            x="629.28px"
            y="150.315px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'GFT-'}
            <tspan x="640.943px " y="150.315px ">
              {'2'}
            </tspan>
            {'7A'}
          </text>
        </g>
        <g transform="matrix(0.706321,0.707891,-0.707891,0.706321,339.343,-434.534)">
          <g transform="matrix(6.516,0,0,6.516,710.529,144.92)" />
          <text
            x="688.08px"
            y="144.92px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT-'}
            <tspan x="703.28px " y="144.92px ">
              {'3'}
            </tspan>
            {'3'}
          </text>
        </g>
      </g>
      <g transform="matrix(0.409072,-0.912502,0.912502,0.409072,128.279,1223.7)">
        <g id="_1A_UNIT_LABEL17">
          <g transform="matrix(6.516,0,0,6.516,1018.57,508.4)" />
          <text
            x="996.12px"
            y="508.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT-'}
            <tspan x="1011.32px " y="508.4px ">
              {'5'}
            </tspan>
            {'4'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL18">
        <g transform="matrix(-0.00418964,-0.999991,0.999991,-0.00418964,-290.029,540.17)">
          <g transform="matrix(5,0,0,5,132.742,412.275)" />
          <text
            x="114.96px"
            y="412.275px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'GF-07A'}
          </text>
        </g>
        <g transform="matrix(3.68549e-17,-1,1,-9.25739e-17,3.89174,4.05866)">
          <g transform="matrix(5,0,0,5,-401.943,143.995)" />
          <text
            x="-425px"
            y="143.995px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'GF-14D-B'}
          </text>
        </g>
        <g transform="matrix(0.704592,-0.709612,0.709612,0.704592,0,0)">
          <g transform="matrix(5,0,0,5,-234.016,348.01)" />
          <text
            x="-252.631px"
            y="348.01px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'GFT-'}
            <tspan x="-240.967px " y="348.01px " />
            {'07'}
          </text>
        </g>
        <g transform="matrix(0.303704,-0.952766,0.952766,0.303704,-187.566,457.02)">
          <g transform="matrix(6.516,0,0,6.516,236.762,357.56)" />
          <text
            x="214.68px"
            y="357.56px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'GFT'}
            <tspan x="227.346px 229.515px " y="357.56px 357.56px ">
              {'-1'}
            </tspan>
            {'5'}
          </text>
        </g>
      </g>
    </svg>
  );
};

export default GroundFloor;
