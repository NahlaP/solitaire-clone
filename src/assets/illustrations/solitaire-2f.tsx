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

interface SecondFloorProps {
  highlightedUnit?: string | null;
  unitData?: Record<string, UnitData>;
  setHighlightedFromFloorPlan?: (unitId: string | null) => void;
}

const SecondFloor: React.FC<SecondFloorProps> = ({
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
      xmlSpace="preserve"
      style={{
        fillRule: 'evenodd',
        clipRule: 'evenodd',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        strokeMiterlimit: 10,
      }}
    >
      <path
        id="front_of_house"
        d="M214.68,370.16L214.68,363.44L216.6,363.44L216.6,362.84L227.16,327.8L228.48,323.36L233.16,308.24L240.24,301.16L241.8,299.48L253.68,287.72L257.4,283.88L257.52,283.76L541.44,283.76L541.44,283.4L558.48,266.48L559.32,265.52L559.32,263L581.52,263L581.52,259.52L591.84,259.52L591.84,262.64L592.68,262.64L592.68,266.48L663.6,283.4L664.92,283.76L665.04,283.76L665.64,283.88L681.12,287.72L730.32,299.48L742.56,302.36L763.2,307.4L800.52,311.24L805.2,311.48L812.04,312.2L812.16,312.56L850.8,316.64L857.04,329.24L857.76,330.68L865.32,345.92L888.36,357.08L894.12,359.96L897,370.52L903.96,395.84L904.08,396.32L907.08,393.32L905.4,391.64L906.24,390.8L907.08,390.08L907.92,390.8L908.64,391.64L913.32,396.32L909,400.16L905.88,403.16L907.44,408.8L909.48,416.6L912.6,428.24L913.8,432.92L914.16,434.24L914.64,435.92L914.76,436.28L915.6,439.64L917.76,447.68L920.04,456.2L941.52,447.68L973.44,435.08L976.2,434.24L979.92,433.28L981,434.24L981.84,435.08L994.8,447.68L1003.56,456.2L1006.32,458.96L1020.72,473L1033.32,485.12L1032.36,487.04L1032.36,487.16L1032,487.04L1029.36,493.04L1029.36,493.16L1005.36,546.8L1002.12,554.12L994.44,571.4L991.56,577.76L986.4,582.56L984,584.96L924.36,607.88L919.8,609.68L919.08,607.88L897.6,584.96L895.44,582.56L876.96,562.88L865.92,551L872.28,544.64L841.2,498.44L827.52,478.04L826.8,477.08L824.88,474.2L824.04,473L803.76,458.96L799.92,456.2L787.56,447.68L775.92,439.64L772.56,436.28L772.32,435.92L715.8,379.28L645.36,365.12L638.52,363.68L631.32,371.24L629.04,373.76L628.08,374.72L621.72,381.56L620.64,382.76L614.76,381.56L580.8,374.72L526.2,374.72L481.32,382.88L481.68,384.08L474.6,385.28L472.8,385.64L467.88,386.48L466.8,385.64L466.44,385.28L465.36,385.52L464.76,385.64L464.4,385.52L463.92,385.28L460.68,384.08L457.32,382.88L435.6,374.72L433.08,373.76L426.24,371.24L420.24,373.76L404.4,380.6L403.32,381.08L380.28,390.8L372.36,394.28L351.24,409.52L342.24,416L341.4,416.6L300.48,431.84L300.48,440.48L297.24,440.48L297.24,443.24L294.96,443.24L294.96,446.6L294.6,447.68L248.16,447.68L248.16,416L241.68,409.52L231.24,399.2L217.68,385.52L217.68,370.16L214.68,370.16ZM357.12,399.2L365.52,390.8L356.008,381.517L365.4,390.8L357.12,399.2ZM699.48,307.4L679.32,302.36L674.28,308.48L672.84,310.16L670.56,312.92L666.48,317.72L667.56,331.52L668.76,347.72L668.76,347.84L670.56,348.2L683.16,351.08L738.12,363.68L744.24,365.12L758.52,379.28L815.76,435.92L816,436.28L870.48,435.92L872.28,434.24L870.96,432.92L867.96,428.24L860.52,416.6L851.88,403.16L845.52,400.64L840.72,398.6L838.92,395.84L830.04,381.56L825.96,379.04L817.8,373.88L816.48,370.64L801.84,332.36L789,329.24L737.4,316.64L720.72,312.56L719.16,312.2L716.16,311.48L715.44,311.24L699.48,307.4ZM410.88,299.48L410.88,301.16L410.76,310.88L410.4,348.2L566.4,347.84L591.48,347.72L599.04,331.52L605.52,317.72L607.8,312.92L609,310.16L604.92,308.48L591,302.36L584.16,299.48L410.88,299.48ZM241.44,363.44L241.32,363.92L243.6,370.16L244.92,373.76L303.96,380.6L307.92,381.08L308.4,380.6L315.12,373.76L317.76,371.24L325.32,363.68L337.8,351.08L337.8,310.88L327.36,301.16L277.8,301.16L275.64,308.24L271.08,323.36L269.76,327.8L253.68,323.36L252.36,327.8L241.68,362.84L241.44,363.44ZM841.08,330.68L805.44,329.24L806.52,332.36L819.96,370.64L825,373.88L833.04,379.04L834.72,381.56L843.48,395.84L850.2,398.6L854.76,400.64L856.44,403.16L864.96,416.6L872.4,428.24L884.04,416.6L891.96,408.8L890.4,403.16L889.68,400.16L888.6,396.32L888.48,395.84L881.76,370.52L859.92,359.96L854.16,357.08L848.64,345.92L841.08,330.68ZM978.6,473L960.12,458.96L924.6,473L921.36,474.2L914.28,477.08L913.2,478.04L892.8,498.44L892.8,538.04L905.76,551L917.52,562.88L937.32,582.56L950.28,577.76L967.32,571.4L961.44,554.12L981,546.8L1004.88,493.16L1005,493.04L997.2,487.04L994.68,485.12L978.6,473Z"
        style={{
          fill: 'rgb(219,219,219)',
          stroke: 'rgb(219,219,219)',
          strokeWidth: '0.1px',
        }}
      />
      {renderUnitWithTooltip(
        'SF-20',
        <g id="SF-20" transform="matrix(0.12,0,0,0.12,0,86.6)">
          <path
            d="M2504,2877L2504,2949L2477,2949L2477,2972L2458,2972L2458,3000L2455,3009L2456,3023L2460,3280L2746,3566L2833,3566L4398,3567L4578,3283L4701,3090L4701,2938L4870,2938L4866,3119L4997,3269L5345,3672L6190,3874L6213,3880L6628,3979L6628,3758L6758,3758L6758,3783L6824,3783L6824,3823L6799,3823L6799,3870L6800,3870L6800,3914L7100,3986L7269,3817L6896,3262L6874,3230L6867,3220L6466,2942L5965,2439L5321,2309L5172,2468L4840,2401L4385,2401L4011,2469L4014,2479L3899,2499L3887,2489L3873,2492L3552,2372L3103,2564L2845,2750L2504,2877"
            style={{
              fill: getUnitFillColor('SF-20'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SF-20') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SF-20') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SF-20'),
            }}
          />
        </g>
      )}
      <path
        id="back_of_house"
        d="M62.16,678.44L62.16,442.76L93.36,411.56L105.84,399.2L107.64,397.28L155.04,399.2L155.04,363.68L172.56,363.609L172.56,363.44L214.68,363.44L214.68,370.16L168.36,370.16L168.36,413.6L118.08,411.56L80.88,448.76L80.88,468.92L96,468.92L96,479.6L98.64,479.6L98.64,487.52L97.32,487.52L97.32,492.2L96,492.2L96,527.12L76.92,527.12L76.92,554.24L78.24,554.24L78.24,558.8L79.68,558.8L79.68,566.84L78.96,566.84L78.96,586.52L77.64,586.52L77.64,614.24L248.16,614.24L248.16,570.56L441.72,566.84L459,566.48L460.92,566.84L482.76,570.56L523.2,577.52L574.32,586.28L626.28,577.52L663,586.28L779.52,614.24L806.16,620.6L806.28,660.2L806.28,710L399.12,710L372,710.12L87.24,710.12L87.24,710L87.6,683.72L87.6,678.44L62.16,678.44ZM1092.24,635.96L1024.92,703.28L1009.92,703.28L1009.92,709.88L953.28,709.88L953.28,677.96L961.08,677.96L961.08,670.28L966.84,670.28L966.84,666.32L979.08,666.32L979.08,668.6L981.48,668.6L981.48,670.28L1044.24,670.28L1048.32,666.2L1044.84,662.72L1049.4,658.04L1054.32,653.24L1044.48,643.4L1048.44,639.56L1050.84,637.04L1053.36,639.56L1055.88,637.04L1056.84,635.96L1057.56,635.24L1053.96,631.64L1061.76,623.84L1063.2,622.28L1066.92,618.68L1070.52,622.28L1074.36,618.56L1075.2,617.72L1073.64,616.16L1072.08,614.72L1073.52,613.28L1076.4,616.16L1077.96,614.72L1082.52,610.04L1083.24,609.32L1079.16,605.24L1087.44,596.96L1089.96,599.6L1096.2,593.36L1097.88,595.04L1095.84,596.96L1093.32,599.6L1091.52,601.4L1095.36,605.24L1099.56,609.32L1100.28,610.04L1104.84,614.72L1106.4,616.16L1107.84,617.72L1108.8,618.68L1112.52,622.28L1113.96,623.84L1100.76,637.04L1098.36,639.56L1097.04,640.76L1095.72,639.56L1093.32,637.04L1092.24,635.96ZM528.36,165.44L528.36,168.68L528.24,168.68L528.24,191L496.44,191L496.44,168.56L496.2,168.56L496.2,166.52L520.2,166.52L520.2,157.04L550.68,165.32L550.68,206L590.04,206L590.04,259.52L581.52,259.52L581.52,218.12L578.16,218.12L578.16,214.76L544.68,214.76L544.68,169.88L528.36,165.44ZM713.28,437.84L713.28,492.2L682.32,492.2L682.32,444.2L702,444.2L702,428.48L713.28,428.48L713.28,434.96L715.32,434.96L715.32,437.84L713.28,437.84ZM434.4,476.72L431.64,476.72L431.64,470.72L434.4,470.72L434.4,433.04L465.36,433.04L465.36,488L453.6,488L453.6,492.44L439.56,492.44L439.56,488L434.4,488L434.4,476.72ZM795.36,564.08L795.36,537.56L810.96,537.56L810.96,540.56L818.88,540.56L818.88,545.36L815.88,545.36L815.88,551L816,551L816,556.28L848.64,564.08L852,564.92L865.92,551L870.84,556.28L875.88,561.68L873.36,564.08L858.24,579.2L798.72,564.92L795.36,564.08ZM124.08,323.6L124.08,310.04L159.12,310.04L159.12,315.8L156.12,315.8L156.12,323.84L159.84,323.84L159.84,330.8L155.76,330.8L155.76,325.76L131.04,325.76L131.04,323.6L124.08,323.6ZM665.4,279.08L665.4,241.04L672.12,241.04L672.12,192.2L682.32,192.2L682.32,165.44L713.28,165.44L713.28,170.36L717.12,170.36L717.12,179.24L715.56,179.24L715.56,182.48L713.28,182.48L713.28,213.32L713.4,213.32L713.4,221.72L682.32,221.72L682.32,241.04L691.92,241.04L691.92,261.68L682.56,261.68L682.56,264.44L681.48,264.44L681.48,284.6L681.12,284.6L681.12,287.72L668.64,284.6L668.28,284.6L665.64,283.88L665.64,279.08L665.4,279.08ZM907.08,390.08L909.6,387.44L910.68,386.48L911.28,385.76L912,386.48L912.6,385.76L913.182,385.207L913.56,384.8L923.28,375.2L923.28,375.08L923.4,375.2L924.72,373.76L927.6,370.88L922.08,365.36L930.36,357.08L935.76,362.48L936.12,362.72L942.076,368.723L944.28,370.88L947.16,373.76L948.207,374.902L949.602,376.308L958.2,384.8L959.76,386.48L970.2,396.92L962.04,405.08L958.56,408.44L954.24,412.76L950.04,408.44L946.56,405.08L943.2,408.44L939.72,405.08L922.08,387.44L920.4,389.24L913.32,396.32L907.08,390.08ZM650.52,463.16L632.52,463.16L632.52,436.4L633.84,436.4L633.84,431.36L645.96,431.36L645.96,433.04L657.72,433.04L657.72,436.28L674.04,436.4L674.04,465.44L650.52,465.44L650.52,463.16ZM473.76,465.44L473.76,436.4L515.4,436.4L515.4,463.28L497.28,463.28L497.28,465.44L473.76,465.44ZM403.44,190.16L372.48,190.16L372.48,137.72L403.44,137.72L403.44,190.16Z"
        style={{
          fill: 'rgb(153,153,153)',
          stroke: 'rgb(153,153,153)',
          strokeWidth: '0.1px',
        }}
      />
      <g id="_0_BG-LAYER">
        <g transform="matrix(0.12,0,0,0.12,0,-25.36)">
          <path
            d="M730,5909L730,5865L518,5865L518,3901L897,3522L1292,3538L1292,3242L1438,3242L1438,3214L1349,3214L1349,3171L1326,3171L1326,3142L1287,3142L1287,3171L1184,3171L1025,2974L1050,2908L1034,2908L1034,2795L1092,2795L1312,2215L1932,1739L2086,1700L2261,1657L2368,1970L2545,1902L2749,1902L2732,1422L3104,1423L3104,1318L2663,1317L2686,1803L2518,1805L2420,1842L2330,1532L1887,1642L1222,2147L1067,2557L902,2993L1127,3274L1235,3275L1251,3277L1251,3497L886,3477L471,3883L471,5911L730,5909"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,0.68)">
          <path
            d="M8416,5855L8416,5910L8695,5910L9632,4966L9665,4852L8653,3872L8605,3982L8238,3613L8252,3252L7946,2891L7702,2606L7506,2380L7210,2041L6958,2199L6826,2147L6802,1903L6036,1125L4838,1270L4845,1610L4720,1611L4727,1305L3985,1102L3104,1101L3104,1142L3362,1142L3362,1205L3972,1205L4589,1372L4589,1711L4939,1711L4939,1360L5999,1249L6691,1941L6737,2212L6976,2320L6970,2313L7109,2221L7324,2379L7339,2393L7491,2578L7507,2594L7572,2647L7698,2766L7829,2984L7798,3015L7801,3017L7985,3201L8021,3238L8139,3356L8112,3620L8166,3605L8611,4037L8631,3996L9509,4876L9265,5120L9196,5051L9169,5078L9283,5193L9142,5334L9102,5294L8541,5855L8416,5855"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_0_FOH-CORRIDOR">
        <g transform="matrix(0.12,0,0,0.12,0,-159.76)">
          <path
            d="M2011,4364L2041,4446L2566,4507L2815,4257L2815,3922L2728,3841L2315,3841L2248,4063L2114,4026L2011,4364"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,199.52)">
          <path
            d="M8061,3099L7811,3192L7440,2821L7440,2491L7619,2313L8001,2162L8375,2446L8175,2894L8012,2955L8061,3099"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-103.36)">
          <path
            d="M6800,4497L7254,4494L7269,4480L7258,4469L7099,4221L7006,4183L6917,4041L6815,3977L6682,3631L5661,3381L5619,3432L5588,3469L5554,3509L5563,3624L5573,3760L6202,3904L6800,4497"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-194.32)">
          <path
            d="M3424,4115L3420,4521L4929,4517L5075,4204L4868,4115L3424,4115"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,230.48)">
          <path
            d="M7152,2906L5345,2473L4866,1920L4866,1739L4701,1739L4701,1891L4398,2368L2746,2367L2460,2081L2455,1810L2068,1810L2068,1819L2074,1819L2111,2092L1309,2244L1471,2834L2068,2834L3825,2800L4786,2965L5219,2892L7160,3357L7451,3250L7486,3237L7659,3145L7299,2760"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_1A_FINAL-Leaseline">
        <g transform="matrix(0.12,0,0,0.12,0,-322.96)">
          <path
            d="M4846,4854L4917,4854"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,689.88,581.48)">
          <path
            d="M1761,3960L1817,3960"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,316.88)">
          <path
            d="M7659,2425L7308,2050L7216,1951"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,497.24)">
          <path
            d="M8413,1717L8541,1717L9102,1156"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_1A_FINAL-Leaseline1">
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,-50.7581,66.9409)">
          <path
            d="M7548.23,3740L7621.77,3740"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,-34.3941,27.1947)">
          <path
            d="M8007.74,3741L8098.26,3741"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g id="_1A_FINAL-Leaseline2">
        <g transform="matrix(0.12,0,0,0.12,0,83.48)">
          <path
            d="M3597,3277L3620,3277L3620,3371L3663,3371L3663,3408L3780,3408L3780,3371L3878,3371L3878,2913L3620,2913L3620,3227L3597,3227L3597,3277"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,59.84)">
          <path
            d="M3948,3138L3948,3380L4144,3380L4144,3362L4295,3362L4295,3138L3948,3138"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,54.8)">
          <path
            d="M5271,3180L5271,3403L5421,3403L5421,3422L5617,3422L5617,3180L5481,3179L5481,3152L5383,3152L5383,3138L5282,3138L5282,3180L5271,3180"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,78.68)">
          <path
            d="M5686,3046L5686,3446L5944,3446L5944,2993L5961,2993L5961,2969L5944,2969L5944,2915L5850,2915L5850,3046L5686,3046"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-478.96)">
          <path
            d="M4335,5300L4589,5369L4589,5708L4917,5708"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,0.8)">
        <g id="_1A_FINAL-Leaseline3">
          <path
            d="M1235,3057L1127,3056L902,2775L912,2748L1222,1929L1248,1909L1887,1424L2330,1314L2420,1624L2518,1587L2686,1585L2663,1099L3985,1101L4727,1304L4720,1610L4845,1609L4838,1269L6036,1124L6802,1902L6826,2146L6958,2198L7210,2040L7801,2719L8252,3251L8238,3612L8605,3981L8653,3871L9665,4851L9632,4965L8695,5909L727,5911L730,5691L471,5693L471,3665L886,3259L1251,3279L1251,3059L1235,3057"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.0851419,-0.0845627,-0.0845627,-0.0851419,443.233,1374.12)">
        <g id="_00_border">
          <path
            d="M7121.91,2263L7329.09,2263"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      {renderUnitWithTooltip(
        'SF-12',
        <g id="SF-12" transform="matrix(0.12,0,0,0.12,0,1.64)">
          <path
            d="M7575,3321L7549,3346L7667,3788L8112,3612L8139,3348L8085,3294L7952,3426L7888,3362L7860,3390L7684,3215L7577,3323L7575,3321"
            style={{
              fill: getUnitFillColor('SF-12'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SF-12') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SF-12') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SF-12'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'SF-01',
        <g id="SF-01" transform="matrix(0.12,0,0,0.12,0,142.4)">
          <path
            d="M2068,2553L2068,2280L1814,2026L1814,1898L1403,1898L1403,2260L984,2243L674,2553L674,2721L800,2721L800,2810L822,2810L822,2876L811,2876L811,2915L800,2915L800,3206L641,3206L641,3432L652,3432L652,3470L664,3470L664,3537L658,3537L658,3701L647,3701L647,3932L2068,3932L2068,3568L1471,3568L1309,2978L2068,2835L2068,2802L2108,2802L2074,2553L2068,2553"
            style={{
              fill: getUnitFillColor('SF-01'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SF-01') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SF-01') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SF-01'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'SF-02',
        <g id="SF-02" transform="matrix(0.12,0,0,0.12,0,-333.28)">
          <path
            d="M3376,5142L4512,5142L4512,5139L4661,4990L4661,4969L4846,4969L4846,4595L4818,4595L4818,4567L4539,4567L4539,4193L4403,4156L4403,4183L4402,4183L4402,4369L4137,4369L4137,4182L4135,4182L4135,4165L4335,4165L4335,4086L3972,3988L3362,3988L3362,4364L3104,4364L3104,3989L2854,3989L2854,4003L2819,4003L2819,3988L2732,3988L2749,4431L2749,4468L2545,4468L2368,4536L2261,4223L2086,4266L2090,4283L2047,4293L2043,4277L1932,4305L1312,4781L1092,5361L1326,5361L1326,5409L1301,5409L1301,5476L1332,5476L1332,5534L1298,5534L1298,5492L1092,5492L1092,5474L1050,5474L1025,5540L1184,5737L1287,5737L1287,5708L1326,5708L1326,5737L1349,5737L1349,5780L1438,5780L1438,5806L1805,5806L1805,5801L1943,5346L2080,5209L2107,5181L2146,5142L3376,5142"
            style={{
              fill: getUnitFillColor('SF-02'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SF-02') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SF-02') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SF-02'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'SF-04',
        <g id="SF-04" transform="matrix(0.12,0,0,0.12,0,-379.24)">
          <path
            d="M5686,5169L5686,5008L5945,5008L5945,4938L5944,4938L5944,4681L5963,4681L5963,4654L5976,4654L5976,4580L5944,4580L5944,4539L5686,4539L5686,4762L5601,4762L5601,5169L5545,5169L5545,5486L5547,5486L5547,5526L4939,5381L4939,5349L4932,5349L4932,5323L4917,5323L4917,5104L4929,5104L4929,5074L4917,5074L4917,4877L4939,4877L4939,4526L5999,4415L6691,5107L6737,5378L6976,5486L6777,5685L6767,5762L6710,5756L6671,5754L6360,5722L5676,5558L5676,5532L5679,5532L5679,5364L5688,5364L5688,5341L5766,5341L5766,5169L5686,5169"
            style={{
              fill: getUnitFillColor('SF-04'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SF-04') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SF-04') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SF-04'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'SF-11',
        <g id="SF-11" transform="matrix(0.12,0,0,0.12,0,-178.48)">
          <path
            d="M6768,4092L6767,4089L6770,4065L6777,4012L6976,3813L6970,3806L7109,3714L7324,3872L7339,3886L7491,4071L7507,4087L7572,4140L7698,4259L7829,4477L7798,4508L7753,4463L7684,4532L7730,4578L7695,4614L7694,4613L7600,4708L7594,4702L7545,4751L7559,4765L7534,4790L7455,4491L7451,4487L7211,4370L7090,4126L6768,4092"
            style={{
              fill: getUnitFillColor('SF-11'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SF-11') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SF-11') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SF-11'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'SFT-11',
        <g id="SFT-11" transform="matrix(0.12,0,0,0.12,0,-84.52)">
          <path
            d="M7270,4273L7433,4111L7348,3792L7118,3680L7009,3460L6712,3448L6833,3793L6942,3863L7029,4003L7123,4043L7270,4273"
            style={{
              fill: getUnitFillColor('SFT-11'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SFT-11') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SFT-11') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SFT-11'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'SF-19',
        <g id="SF-19" transform="matrix(0.12,0,0,0.12,0,348.2)">
          <path
            d="M6718,2270L6719,3015L7944,3014L7944,2748L8009,2748L8009,2684L8057,2684L8057,2651L8159,2651L8159,2670L8179,2670L8179,2684L8702,2684L8736,2650L8707,2621L8786,2542L8704,2460L8757,2407L8778,2428L8813,2392L8783,2362L8891,2254L8921,2284L8960,2246L8934,2221L8946,2209L8970,2233L9027,2176L8993,2142L9062,2073L9083,2095L9135,2043L9149,2057L9096,2110L9169,2182L9196,2155L9265,2224L9509,1980L8631,1100L8603,1158L8600,1157L8578,1208L8562,1243L8263,1913L8200,1973L7665,2179L7659,2164L7486,2256L7160,2376L6718,2270"
            style={{
              fill: getUnitFillColor('SF-19'),
              fillRule: 'nonzero',
              stroke: isHighlighted('SF-19') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('SF-19') ? 5 : 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              ...getHighlightStyles('SF-19'),
            }}
          />
        </g>
      )}
      <g id="_1A_UNIT-NO.">
        <g transform="matrix(8.72676,0,0,8.72676,897.539,327.08)" />
        <text
          x="867.96px"
          y="327.08px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SF- 11'}
        </text>
        <g transform="matrix(8.72676,0,0,8.72676,995.549,637.52)" />
        <text
          x="968.88px"
          y="637.52px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SF-19'}
        </text>
        <g transform="matrix(8.72676,0,0,8.72676,745.259,240.68)" />
        <text
          x="715.68px"
          y="240.68px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SF- 04'}
        </text>
        <g transform="matrix(8.72676,0,0,8.72676,155.339,473.48)" />
        <text
          x="125.76px"
          y="473.48px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SF- 01'}
        </text>
        <g transform="matrix(8.72676,0,0,8.72676,408.419,248.96)" />
        <text
          x="378.84px"
          y="248.96px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SF- 02'}
        </text>
        <g transform="matrix(8.72676,0,0,8.72676,951.299,429.32)" />
        <text
          x="921.72px"
          y="429.32px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SF- 12'}
        </text>
        <g transform="matrix(8.72676,0,0,8.72676,588.539,402.08)" />
        <text
          x="558.96px"
          y="402.08px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SF- 20'}
        </text>
        <g transform="matrix(8.72676,0,0,8.72676,871.679,377)" />
        <text
          x="835.8px"
          y="377px"
          style={{
            fontFamily: "'Arial-Black', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: '8.727px',
          }}
        >
          {'SFT-'}
          <tspan x="857.129px " y="377px " />
          {'11'}
        </text>
      </g>
    </svg>
  );
};

export default SecondFloor;
