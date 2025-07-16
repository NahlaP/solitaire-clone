import * as React from 'react';
import { Tooltip } from '@mui/material';
import { useRouter } from 'src/routes/hooks';

interface UnitData {
  id: string;
  unit: string;
  shop: string;
  estimatedTradeDate?: string;
  floor?: string;
}

interface SecondFloorProps {
  highlightedUnit?: string | null;
  unitData?: Record<string, UnitData>;
  setHighlightedFromFloorPlan?: (unitId: string | null) => void;
}

const SecondFloor: React.FC<SecondFloorProps> = ({ highlightedUnit, unitData = {}, setHighlightedFromFloorPlan }) => {
  const router = useRouter();
  // Helper function to determine if a unit should be highlighted
  const isHighlighted = (unitId: string) => {
    return highlightedUnit && unitId.toLowerCase() === highlightedUnit.toLowerCase();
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
      onMouseEnter: () => setHighlightedFromFloorPlan?.(unitId),
      onMouseLeave: () => setHighlightedFromFloorPlan?.(null),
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
    <g id="front_of_house">
      <g transform="matrix(0.12,0,0,0.12,0,28.88)">
        <path
          d="M2000,3497L2388,3497L2390,3488L2390,3460L2410,3460L2410,3437L2436,3437L2436,3365L2778,3238L3036,3052L3485,2860L3805,2980L3819,2978L3831,2987L3946,2968L3943,2957L4318,2889L4772,2889L5104,2956L5253,2797L5898,2927L6398,3430L6800,3708L6807,3718L6828,3751L7202,4305L7149,4359L7591,4832L7597,4847L8132,4641L8195,4582L8510,3876L8533,3826L8535,3827L8543,3810L8099,3377L8045,3392L7599,3569L7482,3126L7507,3101L7509,3103L7544,3069L7491,3017L7478,3031L7492,3044L7467,3069L7384,2766L7144,2649L7023,2405L6701,2371L6700,2368L6642,2362L6603,2361L6292,2328L5609,2164L5480,2133L4872,1987L4872,1956L4865,1956L4865,1929L4778,1929L4778,1958L4594,1958L4594,1979L4445,2129L4058,2129L4058,2131L3309,2131L3309,2129L3001,2129L3001,2131L2079,2131L1875,2335L1737,2790L1737,2796L1721,2796L1721,2851L1746,2851L1746,2979L2000,3233L2000,3497"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,201.32)">
        <path
          d="M7994,3091L7744,3185L7373,2814L7373,2483L7551,2305L7934,2154L8308,2438L8107,2887L7945,2947L7994,3091"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-101.56)">
        <path
          d="M6733,4489L7186,4487L7202,4473L7190,4461L7032,4214L6939,4175L6850,4034L6747,3969L6614,3624L5594,3374L5552,3424L5521,3461L5487,3502L5496,3616L5506,3752L6134,3896L6733,4489"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,232.16)">
        <path
          d="M2038,1820L2078,2110L1280,2261L1426,2796L3758,2794L4719,2959L5151,2885L7093,3350L7384,3242L7419,3230L7100,2903L7085,2900L5278,2466L4799,1913L4799,1732L4633,1732L4633,1884L4331,2362L2680,2360L2393,2072L2388,1803L2038,1803L2038,1820"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-192.52)">
        <path
          d="M3357,4107L3353,4514L4862,4510L5008,4197L4801,4107L3357,4107"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-158.08)">
        <path
          d="M1944,4357L1974,4440L2499,4500L2748,4251L2748,3915L2660,3834L2248,3834L2181,4056L2047,4020L1944,4357"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
    <g id="back_of_house">
      <g transform="matrix(0.12,0,0,0.12,0,201.68)">
        <path
          d="M716,3980L783,3980L783,3445L579,3445L579,3214L591,3214L591,3050L598,3050L596,2984L585,2984L585,2945L574,2945L574,2719L732,2719L732,2428L743,2428L743,2390L755,2390L755,2323L732,2323L732,2234L607,2234L607,2067L917,1757L1336,1773L1336,1411L1721,1411L1721,1356L1224,1358L1225,1653L830,1637L451,2016L451,2308L657,2308L657,2666L451,2666L451,3536L716,3536L716,3980"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-423.76)">
        <path
          d="M4268,4927L4336,4927L4336,4918L4472,4954L4472,5328L4751,5328L4751,5356L4778,5356L4778,5701L4849,5701L4849,5256L4522,5256L4522,4916L4277,4850L4268,4847L4268,4927"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-360.4)">
        <path
          d="M5480,5377L5609,5408L5609,5382L5612,5383L5612,5215L5620,5215L5620,5191L5618,5019L5618,4612L5534,4612L5534,5019L5477,5019L5477,5337L5480,5337L5480,5377"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-53.68)">
        <path
          d="M7917,3662L7954,3698L7792,3859L7617,3683L7544,3757L7491,3705L7527,3669L7532,3675L7602,3605L7788,3791L7917,3662"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,455.96)">
        <path
          d="M7942,1857L8685,1857L8856,1686L8760,1590L8938,1411L8887,1360L8854,1394L8711,1537L8690,1516L8637,1569L8719,1651L8639,1730L8667,1761L8635,1793L8111,1793L8111,1779L8092,1779L8092,1760L7989,1760L7989,1793L7942,1793L7942,1857"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,273.44)">
        <path
          d="M6561,2208L6561,2394L7129,2530L7240,2419L7149,2321L7033,2437L6647,2344L6647,2208L6561,2208"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
    <g id="_1A_FINAL-Leaseline">
      <g transform="matrix(0.12,0,0,0.12,0,3.44)">
        <path
          d="M7507,3313L7482,3338L7599,3781L8045,3604L8072,3340L8018,3286L7885,3418L7821,3354L7792,3383L7617,3207L7509,3315L7507,3313"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,144.08)">
        <path
          d="M2000,2546L2000,2273L1746,2019L1746,1891L1336,1891L1336,2253L917,2237L607,2547L607,2714L732,2714L732,2803L755,2803L755,2870L743,2870L743,2908L732,2908L732,3199L574,3199L574,3425L585,3425L585,3464L596,3464L596,3530L591,3530L591,3694L579,3694L579,3925L2000,3925L2000,3562L1403,3562L1241,2971L2000,2828L2000,2795L2041,2795L2006,2546L2000,2546"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-8.32)">
        <path
          d="M2004,3543L2003,3541L2001,3539L1999,3539L1997,3541L1996,3543L1997,3545L1999,3547L2001,3547L2003,3545L2004,3543Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-69.28)">
        <path
          d="M1750,3797L1749,3795L1747,3793L1745,3793L1743,3795L1742,3797L1743,3799L1745,3801L1747,3801L1749,3799L1750,3797Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-100)">
        <path
          d="M1750,3925L1749,3923L1747,3921L1745,3921L1743,3923L1742,3925L1743,3927L1745,3929L1747,3929L1749,3927L1750,3925Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-100)">
        <path
          d="M1340,3925L1339,3923L1337,3921L1335,3921L1333,3923L1332,3925L1333,3927L1335,3929L1337,3929L1339,3927L1340,3925Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-13.12)">
        <path
          d="M1340,3563L1339,3561L1337,3559L1335,3559L1333,3561L1332,3563L1333,3565L1335,3567L1337,3567L1339,3565L1340,3563Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-16.96)">
        <path
          d="M921,3579L920,3577L918,3575L916,3575L914,3577L913,3579L914,3581L916,3583L918,3583L920,3581L921,3579Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,57.44)">
        <path
          d="M611,3269L610,3267L608,3265L606,3265L604,3267L603,3269L604,3271L606,3273L608,3273L610,3271L611,3269Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,97.52)">
        <path
          d="M611,3102L610,3100L608,3098L606,3098L604,3100L603,3102L604,3104L606,3106L608,3106L610,3104L611,3102Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,97.52)">
        <path
          d="M736,3102L735,3100L733,3098L731,3098L729,3100L728,3102L729,3104L731,3106L733,3106L735,3104L736,3102Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,118.88)">
        <path
          d="M736,3013L735,3011L733,3009L731,3009L729,3011L728,3013L729,3015L731,3017L733,3017L735,3015L736,3013Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,118.88)">
        <path
          d="M759,3013L758,3011L756,3009L754,3009L752,3011L751,3013L752,3015L754,3017L756,3017L758,3015L759,3013Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,134.96)">
        <path
          d="M759,2946L758,2944L756,2942L754,2942L752,2944L751,2946L752,2948L754,2950L756,2950L758,2948L759,2946Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,134.96)">
        <path
          d="M747,2946L746,2944L744,2942L742,2942L740,2944L739,2946L740,2948L742,2950L744,2950L746,2948L747,2946Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,144.08)">
        <path
          d="M747,2908L746,2906L744,2904L742,2904L740,2906L739,2908L740,2910L742,2912L744,2912L746,2910L747,2908Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,144.08)">
        <path
          d="M736,2908L735,2906L733,2904L731,2904L729,2906L728,2908L729,2910L731,2912L733,2912L735,2910L736,2908Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,213.92)">
        <path
          d="M736,2617L735,2615L733,2613L731,2613L729,2615L728,2617L729,2619L731,2621L733,2621L735,2619L736,2617Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,213.92)">
        <path
          d="M578,2617L577,2615L575,2613L573,2613L571,2615L570,2617L571,2619L573,2621L575,2621L577,2619L578,2617Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,268.16)">
        <path
          d="M578,2391L577,2389L575,2387L573,2387L571,2389L570,2391L571,2393L573,2395L575,2395L577,2393L578,2391Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,268.16)">
        <path
          d="M589,2391L588,2389L586,2387L584,2387L582,2389L581,2391L582,2393L584,2395L586,2395L588,2393L589,2391Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,277.52)">
        <path
          d="M589,2352L588,2350L586,2348L584,2348L582,2350L581,2352L582,2354L584,2356L586,2356L588,2354L589,2352Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,277.52)">
        <path
          d="M600,2352L599,2350L597,2348L595,2348L593,2350L592,2352L593,2354L595,2356L597,2356L599,2354L600,2352Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,293.36)">
        <path
          d="M600,2286L599,2284L597,2282L595,2282L593,2284L592,2286L593,2288L595,2290L597,2290L599,2288L600,2286Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,293.36)">
        <path
          d="M595,2286L594,2284L592,2282L590,2282L588,2284L587,2286L588,2288L590,2290L592,2290L594,2288L595,2286Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,332.72)">
        <path
          d="M595,2122L594,2120L592,2118L590,2118L588,2120L587,2122L588,2124L590,2126L592,2126L594,2124L595,2122Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,332.72)">
        <path
          d="M583,2122L582,2120L580,2118L578,2118L576,2120L575,2122L576,2124L578,2126L580,2126L582,2124L583,2122Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,388.16)">
        <path
          d="M583,1891L582,1889L580,1887L578,1887L576,1889L575,1891L576,1893L578,1895L580,1895L582,1893L583,1891Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,388.16)">
        <path
          d="M2004,1891L2003,1889L2001,1887L1999,1887L1997,1889L1996,1891L1997,1893L1999,1895L2001,1895L2003,1893L2004,1891Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,301.04)">
        <path
          d="M2004,2254L2003,2252L2001,2250L1999,2250L1997,2252L1996,2254L1997,2256L1999,2258L2001,2258L2003,2256L2004,2254Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,301.04)">
        <path
          d="M1407,2254L1406,2252L1404,2250L1402,2250L1400,2252L1399,2254L1400,2256L1402,2258L1404,2258L1406,2256L1407,2254Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,159.2)">
        <path
          d="M1245,2845L1244,2843L1242,2841L1240,2841L1238,2843L1237,2845L1238,2847L1240,2849L1242,2849L1244,2847L1245,2845Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,124.88)">
        <path
          d="M2004,2988L2003,2986L2001,2984L1999,2984L1997,2986L1996,2988L1997,2990L1999,2992L2001,2992L2003,2990L2004,2988Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,116.96)">
        <path
          d="M2004,3021L2003,3019L2001,3017L1999,3017L1997,3019L1996,3021L1997,3023L1999,3025L2001,3025L2003,3023L2004,3021Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,116.96)">
        <path
          d="M2045,3021L2044,3019L2042,3017L2040,3017L2038,3019L2037,3021L2038,3023L2040,3025L2042,3025L2044,3023L2045,3021Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,57.2)">
        <path
          d="M2010,3270L2009,3268L2007,3266L2005,3266L2003,3268L2002,3270L2003,3272L2005,3274L2007,3274L2009,3272L2010,3270Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-331.48)">
        <path
          d="M3309,5134L4058,5134L4058,5132L4445,5132L4594,4982L4594,4961L4778,4961L4778,4587L4751,4587L4751,4559L4522,4559L4522,4644L4472,4644L4472,4185L4336,4149L4336,4176L4334,4176L4334,4362L4069,4362L4069,4174L4068,4174L4068,4158L4268,4158L4268,4078L3904,3980L3295,3980L3295,4356L3037,4356L3036,3981L2787,3981L2787,3995L2752,3995L2752,3980L2665,3980L2681,4423L2681,4461L2478,4461L2300,4529L2194,4215L2018,4259L2022,4275L1980,4286L1976,4269L1865,4297L1245,4773L1024,5353L1229,5353L1229,5352L1258,5352L1258,5402L1229,5402L1229,5468L1265,5468L1265,5526L1231,5526L1231,5485L1025,5485L1025,5467L983,5467L958,5533L1116,5730L1219,5730L1219,5701L1258,5701L1258,5730L1282,5730L1282,5772L1371,5772L1371,5799L1737,5799L1737,5793L1875,5338L2012,5201L2003,5191L2030,5164L2040,5174L2079,5134L3001,5134L3001,5121L3039,5121L3039,5132L3309,5132L3309,5134"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,88.4)">
        <path
          d="M2436,2869L2436,2941L2410,2941L2410,2964L2390,2964L2390,2992L2414,2992L2414,3015L2392,3015L2392,3272L2678,3558L2766,3558L2766,3522L4288,3523L4471,3243L4498,3260L4626,3062L4624,2737L4803,2738L4799,3111L4930,3261L4954,3240L5292,3631L6123,3831L6123,3775L6146,3775L6146,3837L6561,3936L6561,3750L6691,3750L6691,3775L6756,3775L6756,3815L6731,3815L6731,3862L6733,3862L6733,3907L7033,3979L7202,3809L6828,3255L6817,3262L6795,3230L6807,3222L6800,3212L6398,2934L5898,2431L5253,2301L5104,2460L4772,2393L4318,2393L3943,2461L3946,2472L3831,2491L3819,2482L3805,2484L3485,2364L3036,2556L2778,2742L2436,2869"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-377.56)">
        <path
          d="M5618,5162L5618,5001L5878,5001L5878,4932L5877,4932L5877,4675L5896,4675L5896,4647L5908,4647L5908,4573L5877,4573L5877,4532L5618,4532L5618,4755L5534,4755L5534,5162L5477,5162L5477,5480L5480,5480L5480,5520L4872,5374L4872,5343L4865,5343L4865,5316L4849,5316L4849,5097L4862,5097L4862,5068L4849,5068L4849,4871L4872,4871L4872,4520L5931,4408L6624,5101L6670,5372L6909,5479L6710,5678L6700,5755L6642,5749L6643,5738L6605,5734L6603,5748L6292,5715L5609,5551L5609,5525L5612,5526L5612,5358L5620,5358L5620,5334L5699,5334L5699,5162L5618,5162"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-176.8)">
        <path
          d="M6701,4085L6701,4059L6710,4005L6909,3806L6902,3800L7042,3707L7256,3866L7271,3880L7424,4064L7440,4080L7505,4133L7631,4253L7762,4470L7730,4502L7685,4457L7617,4525L7663,4571L7627,4607L7627,4606L7532,4701L7527,4695L7478,4745L7492,4758L7467,4783L7387,4485L7384,4480L7144,4363L7023,4119L6701,4085"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-82.72)">
        <path
          d="M7203,4266L7365,4103L7280,3784L7051,3673L6941,3452L6645,3440L6765,3785L6875,3855L6961,3995L7056,4035L7203,4266"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,342.8)">
        <path
          d="M6651,2373L6651,3008L7877,3008L7877,2800L7942,2800L7942,2736L7989,2736L7989,2703L8092,2703L8092,2722L8111,2722L8111,2736L8635,2736L8668,2703L8639,2673L8719,2594L8637,2512L8690,2459L8711,2480L8746,2445L8715,2414L8823,2306L8854,2337L8892,2298L8867,2273L8878,2261L8903,2286L8960,2229L8926,2194L8994,2126L9016,2147L9068,2095L9082,2109L9029,2162L9101,2235L9129,2207L9197,2276L9441,2032L8564,1152L8535,1211L8533,1210L8510,1260L8523,1266L8507,1301L8495,1296L8195,1966L8132,2025L7597,2231L7591,2216L7413,2285L7423,2311L7423,2355L7098,2480L6651,2373"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,2.48)">
        <path
          d="M1167,3050L1060,3050L835,2768L844,2741L1155,1922L1181,1902L1820,1417L2263,1307L2353,1617L2451,1580L2619,1578L2596,1092L3918,1095L4660,1297L4653,1603L4778,1603L4771,1262L5969,1117L6734,1896L6759,2139L6890,2191L7143,2033L7734,2712L8184,3244L8170,3605L8538,3975L8586,3865L9598,4844L9564,4958L8628,5903L660,5904L662,5685L404,5686L404,3658L819,3253L1183,3272L1184,3052L1167,3050"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
    </g>
    <g id="_1A_FINAL-Leaseline1">
      <g transform="matrix(0.12,0,0,0.12,0,439.16)">
        <path
          d="M783,1891L2000,1891L2000,1466L783,1466L783,1891"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-321.28)">
        <path
          d="M4778,4847L4849,4847"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,680.82,574.22)">
        <path
          d="M1693.5,3952.5L1748.5,3952.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,253.64)">
        <path
          d="M6647,2373L6647,2509L6733,2530"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,318.68)">
        <path
          d="M7591,2417L7240,2042L7149,1944"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,547.64)">
        <path
          d="M7877,1093L8349,1093L8349,1360L7877,1360L7877,1093"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,162.677,9.46268)">
        <path
          d="M8920.98,1732.8L9184.02,1732.8L9183.32,1932.91L8921.68,1932.91L8920.98,1732.8"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,499.04)">
        <path
          d="M8346,1709L8474,1709L9034,1149"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,441.56)">
        <path
          d="M8938,1531L8760,1710L8856,1806"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,515.6)">
        <path
          d="M8349,1360L8685,1360"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,759.72,530)">
        <path
          d="M3032,1508L3299,1508L3299,1092L3032,1092L3032,1508"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,463.28)">
        <path
          d="M451,1800L716,1800L716,1356L451,1356L451,1800"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,1379.4,559.28)">
        <path
          d="M5614,1092L5881,1092L5881,1264L5614,1264L5614,1092"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,132.96,158.24)">
        <path
          d="M451,3028L657,3028L657,2670L451,2670L451,3028"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-206.56)">
        <path
          d="M967,4426L1233,4426L1233,4312L967,4312L967,4426"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-512.32)">
        <path
          d="M3036,5862L3295,5862L3295,5424L3036,5424L3036,5862"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1308.36,881.96)">
        <path
          d="M5495,5285L5741,5285"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.0856571,0.0840409,0.0840409,-0.0856571,-55.5515,82.0205)">
        <path
          d="M7480.38,3733L7554.62,3733"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-77.08)">
        <path
          d="M7647,3845L7788,3986L7917,3857L7733,3673L7603,3801L7647,3845"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-46)">
        <path
          d="M7821,3766L7954,3634L8018,3698"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,-214.982,468.933)">
        <path
          d="M2795.48,3607.4L2918.52,3607.4L2917.81,3827.31L2796.19,3827.31L2795.48,3607.4"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,85.16)">
        <path
          d="M3529,3270L3553,3270L3553,3364L3596,3364L3596,3401L3712,3401L3712,3364L3811,3364L3811,2906L3553,2906L3553,3220L3529,3220L3529,3270"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,61.64)">
        <path
          d="M3880,3130L3880,3373L4076,3373L4076,3354L4228,3354L4228,3130L3880,3130"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,56.6)">
        <path
          d="M5204,3172L5204,3396L5354,3396L5354,3415L5549,3415L5549,3172L5414,3172L5414,3144L5316,3144L5316,3130L5214,3130L5214,3172L5204,3172"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,80.48)">
        <path
          d="M5618,3039L5618,3438L5877,3438L5877,2986L5894,2986L5894,2961L5877,2961L5877,2908L5782,2908L5782,3039L5618,3039"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,484.56,55.04)">
        <path
          d="M2000,3279L2038,3279"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-468.88)">
        <path
          d="M4522,5292L4522,5632L4849,5632"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-507.04)">
        <path
          d="M4268,5621L4336,5621"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.115803,0.0314583,0.0314583,-0.115803,-159.814,679.959)">
        <path
          d="M4263.4,5666.5L4526.6,5666.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,490.16)">
        <path
          d="M2000,1466L3032,1466"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,503.36)">
        <path
          d="M716,1466L783,1466L783,1356"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 9,
          }}
        />
      </g>
    </g>
    <g id="_0_BG-LAYER">
      <g transform="matrix(0.12,0,0,0.12,0,-23.68)">
        <path
          d="M662,5903L663,5858L451,5858L451,3894L830,3515L1225,3531L1224,3236L1370,3235L1371,3207L1282,3207L1282,3165L1258,3165L1258,3136L1219,3136L1219,3165L1116,3165L958,2968L983,2902L967,2902L967,2788L1024,2788L1245,2208L1865,1732L2018,1694L2194,1650L2300,1964L2478,1896L2681,1896L2665,1415L3036,1416L3036,1352L3037,1311L2596,1310L2619,1796L2451,1798L2353,1835L2263,1525L1820,1635L1155,2140L999,2550L835,2986L1060,3268L1167,3268L1184,3270L1183,3490L819,3471L404,3876L404,5904L662,5903"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,2.48)">
        <path
          d="M8349,5847L8349,5903L8628,5903L9564,4958L9598,4844L8586,3865L8538,3975L8170,3605L8184,3244L7879,2883L7635,2598L7438,2372L7143,2033L6890,2191L6759,2139L6734,1896L5969,1117L4771,1262L4778,1603L4653,1603L4660,1297L3918,1095L3037,1093L3037,1134L3295,1134L3295,1197L3904,1197L4522,1364L4522,1704L4872,1704L4872,1353L5931,1241L6624,1934L6670,2205L6909,2312L6902,2306L7042,2213L7256,2372L7271,2386L7424,2570L7440,2586L7505,2639L7631,2759L7762,2976L7730,3008L7733,3010L7917,3194L7954,3230L8072,3348L8045,3612L8099,3597L8543,4030L8564,3988L9441,4868L9197,5112L9129,5043L9101,5071L9216,5185L9075,5327L9034,5287L8474,5847L8349,5847"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
  </svg>
  );
};

export default SecondFloor;
