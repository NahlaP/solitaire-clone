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

interface FirstFloorProps {
  highlightedUnit?: string | null;
  unitData?: Record<string, UnitData>;
  setHighlightedFromFloorPlan?: (unitId: string | null) => void;
}

const FirstFloor: React.FC<FirstFloorProps> = ({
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
      <g id="front_of_house">
        <g transform="matrix(0.12,0,0,0.12,0,64.4)">
          <path
            d="M2137,3075L2030,3075L2030,3064L2029,3063L1946,2981L1942,2976L1821,2971L1752,2969L1752,2971L1685,2969L1484,2960L1432,2958L1432,2956L1238,2948L1238,2637L1757,2637L1772,2587L1774,2581L1801,2494L1787,2489L1797,2456L1799,2452L1812,2456L1813,2452L1874,2254L1894,2189L2147,1936L2574,1804L2624,1804L2624,1771L2621,1771L2621,1759L2699,1759L2699,1793L2715,1793L2715,1804L2723,1804L3051,1802L3310,1800L3310,1731L3379,1731L3379,1759L3396,1759L3396,1800L6107,1800L6109,1802L6114,1808L6129,1822L6143,1808L6143,1731L6223,1731L6223,1838L6184,1877L6331,2024L6336,2020L6341,2015L6346,2020L6351,2024L6368,2042L6359,2052L6509,2202L6617,2213L6701,2222L6702,2213L6702,2212L6717,2197L6723,2202L6730,2209L6732,2207L6746,2194L6793,2147L6840,2194L6826,2207L6824,2209L6822,2212L6820,2213L6819,2222L6818,2234L7038,2258L7039,2260L7068,2317L7099,2381L7100,2382L7115,2411L7159,2501L7398,2618L7403,2625L7413,2662L7422,2696L7424,2705L7447,2791L7475,2897L7482,2922L7507,2897L7556,2946L7527,2971L7502,2996L7542,3150L7566,3239L7566,3240L7569,3253L7579,3289L7584,3309L7386,3387L7311,3416L7256,3438L7235,3416L7205,3387L6854,3416L6766,3504L6804,3545L6822,3564L6829,3571L6811,3589L6792,3571L6785,3564L6712,3638L6721,3647L6704,3665L6694,3675L6684,3665L6638,3711L6638,4336L6947,4410L7080,4442L7102,4447L7111,4438L7106,4432L7079,4405L7092,4391L7133,4432L7128,4438L7124,4442L7421,4739L7431,4750L7459,4739L7463,4750L7471,4770L7472,4772L7439,4785L7403,4799L7398,4785L7362,4799L7108,4897L6699,4799L6641,4785L6589,4772L6580,4770L6495,4750L6426,4733L6204,4680L5805,4584L5127,4421L5109,4418L5067,4421L4785,4447L4612,4462L4522,4447L4374,4421L4352,4418L4334,4415L4177,4387L4147,4382L3996,4356L3996,4415L3911,4415L3911,4341L2027,4341L2027,4371L1950,4371L1950,4341L1244,4341L1244,3793L1292,3793L1292,3807L1309,3807L1624,3746L1639,3743L1770,3717L2101,3653L2098,3627L2081,3488L2070,3397L2066,3363L2053,3364L2036,3364L2036,3335L2062,3335L2056,3287L2045,3197L2137,3197L2137,3075ZM6158,2052L6146,2042L6125,2024L6120,2020L5999,1916L5358,1916L5358,2075L5475,2102L5530,2115L5658,2146L5921,2207L6388,2317L6401,2260L6399,2258L6372,2234L6357,2222L6347,2213L6334,2202L6158,2052ZM4614,1934L4357,1934L4357,2102L4819,2102L4786,2075L4614,1934ZM4328,2102L4328,1935L4099,1935L4099,2102L4328,2102ZM4070,1935L3841,1935L3841,2102L4070,2102L4070,1935ZM3814,1935L3554,1935L3411,2058L3359,2102L3814,2102L3814,1935ZM3121,2058L2981,2058L2981,2656L2891,2746L2926,2782L2920,2788L2924,2793L2938,2807L2932,2813L2928,2816L2925,2813L2918,2807L2905,2793L2885,2813L2754,2943L2771,2960L2777,2967L2767,2977L2766,2976L2756,2967L2750,2960L2742,2969L2739,2971L2729,2981L2404,2981L2404,3063L2406,3063L2406,3075L2336,3075L2336,3197L2406,3197L2406,3287L2422,3287L2422,3341L2449,3341L2449,3358L2415,3358L2415,3397L2408,3397L2408,3488L2697,3488L3262,2923L3262,2922L3151,2812L3114,2774L3089,2750L3087,2748L3085,2750L3083,2748L3051,2715L3051,2575L3121,2575L3121,2058ZM7266,2922L7260,2897L7235,2791L7075,2705L7067,2713L7052,2705L7060,2696L6996,2662L6979,2625L6976,2618L6922,2501L6881,2411L6640,2382L6635,2381L6638,2390L6769,2730L6777,2735L6869,2793L6871,2794L6874,2800L6900,2841L6959,2935L6974,2941L7053,2974L7057,2980L7209,3218L7217,3227L7228,3239L7229,3240L7230,3239L7318,3150L7283,2996L7271,2946L7266,2922ZM6891,2841L6865,2800L6859,2796L6857,2794L6854,2793L6762,2735L6760,2730L6629,2390L6591,2381L6323,2317L5858,2207L5596,2146L5582,2205L5565,2275L5647,2294L5626,2380L5626,2381L5622,2399L5581,2390L5543,2381L5541,2380L5541,2381L5517,2479L5510,2509L6134,2658L6149,2662L6299,2812L6410,2922L6410,2923L6776,3289L7201,3253L7216,3240L7217,3239L7205,3227L7200,3218L7047,2980L7032,2974L6954,2941L6950,2935L6891,2841ZM5887,2923L5647,2923L5647,2952L5633,2952L5633,2997L5558,2997L5558,2977L5547,2977L5547,2923L4942,2923L4942,3608L5064,3749L5127,3821L5133,3828L5293,4013L5539,4072L5547,4074L5547,4032L5558,4032L5558,4004L5633,4004L5633,4095L6090,4204L6188,4228L6280,4250L6301,4255L6304,4256L6436,4124L6436,3456L6395,3416L6364,3387L6284,3309L6263,3289L5887,2923ZM4518,2923L4148,2923L3893,2922L3893,2943L3907,2943L3907,2982L3822,2982L3822,2978L3815,2978L3815,2956L3827,2956L3827,2922L3439,2922L3439,2923L2873,3488L2735,3627L2735,3866L2776,3907L3826,3907L3826,3866L3818,3866L3818,3836L3895,3836L3893,3866L3893,3907L4322,3907L4329,3897L4392,3800L4425,3749L4517,3608L4518,3606L4518,2923ZM4573,3800L4510,3897L4866,3828L4903,3821L4834,3749L4573,3800ZM2271,3746L2519,3994L2519,4219L2658,4219L2658,3976L2590,3907L2548,3866L2400,3717L2269,3743L2271,3746ZM2835,4212L3731,4212L3731,4035L2835,4035L2835,4072L2790,4072L2790,4176L2835,4176L2835,4212ZM6769,4495L6748,4584L6725,4680L6946,4733L7016,4750L7101,4770L7099,4750L7097,4739L7080,4569L6769,4495ZM5625,4279L5616,4315L5610,4341L5607,4353L5606,4356L5600,4382L5621,4387L5615,4415L5628,4418L5644,4421L6322,4584L6343,4495L6355,4447L6356,4442L6364,4410L6077,4336L5767,4256L5765,4255L5745,4250L5659,4228L5654,4250L5653,4255L5631,4250L5625,4279ZM4642,3240L4642,3562L4676,3562L4676,3604L4784,3604L4784,3562L4817,3562L4817,3240L4775,3197L4730,3152L4684,3197L4642,3240ZM1441,3962L1423,3919L1380,3962L1380,4216L1547,4216L1441,3962ZM4459,3976L4421,4035L4409,4054L4364,4125L4396,4193L4405,4212L4408,4219L4430,4266L4714,4315L5116,4279L5162,4250L5198,4228L5235,4204L5140,4095L5123,4074L5121,4072L5070,4013L4910,3828L4554,3897L4504,3907L4503,3907L4459,3976ZM1945,3807L1427,3909L1431,3919L1449,3962L1555,4216L1556,4217L2508,4217L2509,3995L2508,3994L2259,3746L1945,3807ZM4363,4054L3912,4054L3912,4193L4274,4193L4318,4125L4363,4054ZM1965,2637L1959,2654L2076,2690L2054,2759L2403,2799L2467,2807L2520,2813L2526,2807L2539,2793L2544,2788L2551,2782L2586,2746L2780,2552L2780,2202L2681,2112L2204,2112L2062,2254L2002,2452L2000,2456L1990,2489L1989,2494L1962,2581L1983,2587L1965,2637ZM3368,2518L3368,2521L4877,2518L4894,2479L4940,2381L4941,2380L4981,2294L4990,2275L5023,2205L4886,2146L4816,2115L3372,2115L3368,2518ZM3568,2531L3568,2612L3487,2691L3482,2696L3482,2774L4771,2774L4815,2681L4880,2539L4885,2531L4885,2530L3735,2531L3568,2531ZM5220,2521L5196,2530L5196,2531L5173,2539L5112,2681L5206,2774L5243,2812L6038,2812L6074,2662L6075,2658L5451,2509L5330,2479L5230,2518L5220,2521ZM7095,3943L7095,3758L7171,3758L7345,3606L7345,3525L7556,3444L8002,3271L8174,3444L8256,3525L8257,3527L8258,3525L8316,3468L8096,3248L8112,3232L8128,3248L8354,3468L8413,3525L8415,3527L8552,3660L8521,3728L8321,4177L8294,4237L8230,4381L8206,4434L8234,4461L8219,4475L8201,4491L8173,4518L8146,4491L7880,4594L7644,4685L7635,4689L7611,4698L7608,4689L7606,4685L7598,4689L7595,4685L7503,4594L7399,4491L7382,4475L7369,4461L7189,4283L7260,4212L7178,4130L7178,3943L7095,3943ZM7566,3595L7388,3773L7388,4104L7759,4475L7796,4461L7868,4434L8009,4381L7960,4237L8122,4177L8323,3728L8233,3660L8058,3527L8056,3525L7949,3444L7742,3525L7566,3595Z"
            style={{
              fill: 'rgb(219,219,219)',
              stroke: 'rgb(219,219,219)',
              strokeWidth: '0.83px',
            }}
          />
        </g>
        <path
          id="_0_FOH-Corridor"
          d="M865.8,608.36L879.36,594.8L893.04,608.36L896.28,611.72L882.72,625.28L865.8,608.36ZM908.64,476.96L881.4,487.52L870.84,476.96L875.76,474.92L910.08,461.48L913.68,474.92L908.64,476.96Z"
          style={{
            fill: 'rgb(219,219,219)',
            stroke: 'rgb(219,219,219)',
            strokeWidth: '0.1px',
            strokeLinecap: 'round',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,11.6)">
        <g id="back_of_house">
          <path
            d="M5558,3893L5162,3893L5162,3540L5558,3540L5558,3483L5555,3483L5555,3437L5637,3437L5637,3483L5633,3483L5633,3762L5892,3762L5892,4161L5633,4161L5633,4399L5635,4399L5635,4444L5557,4444L5557,4399L5558,4399L5558,3893ZM7624,3205L7754,3077L7711,3033L7738,3006L7724,2970L7554,2800L7577,2778L7626,2729L7685,2778L7700,2800L7734,2854L7808,2970L7831,3006L7837,3015L7854,3033L7897,3077L8023,3205L8066,3249L8077,3261L8107,3292L8009,3390L7988,3412L7978,3421L7914,3485L7850,3421L7789,3482L7738,3431L7748,3421L7758,3412L7737,3390L7732,3386L7644,3298L7556,3386L7499,3329L7531,3298L7624,3205L7667,3249L7747,3329L7717,3298L7716,3297L7710,3292L7680,3261L7624,3205ZM6731,2306L6781,2257L6783,2254L6788,2257L6900,2306L6911,2310L6912,2310L6944,2344L6958,2359L6973,2344L6977,2339L7009,2371L7035,2344L7120,2259L7123,2261L7241,2344L7328,2405L7334,2414L7346,2429L7374,2467L7476,2602L7483,2611L7476,2617L7460,2634L7423,2669L7387,2634L7370,2617L7377,2611L7386,2602L7248,2467L7247,2468L7235,2481L7221,2467L7184,2429L7199,2414L7191,2405L7130,2344L7103,2371L7036,2437L7006,2468L6984,2489L6887,2587L6856,2617L6840,2634L6824,2617L6793,2587L6890,2489L6912,2468L6942,2437L6875,2371L6873,2368L6833,2408L6831,2405L6796,2371L6794,2368L6784,2359L6770,2344L6736,2310L6731,2306ZM464,5271L464,4045L519,4045L672,4044L736,4044L736,4056L758,4056L758,4123L748,4123L747,4161L736,4161L736,4452L575,4452L575,4497L597,4497L597,4564L575,4564L575,4836L545,4836L545,4875L533,4875L533,4919L561,4919L561,4964L533,4964L533,5080L561,5080L561,5125L533,5125L533,5199L837,5199L837,5244L810,5244L810,5533L883,5533L883,5505L928,5505L928,5533L994,5533L994,5505L1047,5505L1047,5533L1350,5533L1350,5412L1316,5412L1316,5373L1350,5373L1350,5346L1427,5346L1427,5323L1502,5323L1502,5346L1680,5346L1680,5323L1841,5323L1841,5346L1947,5346L1947,4864L1936,4864L1936,4825L1947,4825L1947,4811L2012,4811L2012,5346L2191,5346L2191,5326L2277,5326L2277,5346L2295,5346L2295,5334L2334,5334L2334,5320L2406,5320L2406,5346L2722,5346L2722,5323L2864,5323L2864,5346L3237,5346L3237,5317L3390,5318L3390,5346L3568,5346L3568,5448L3523,5448L3523,5420L3484,5420L3484,5675L3568,5675L3568,5652L3639,5652L3639,5675L3920,5675L3920,5215L3908,5215L3908,4894L3897,4894L3897,4855L3996,4855L3996,4868L3999,4868L3999,5216L3988,5216L3988,5237L3987.58,5420L4092,5420L4092,5394L4164,5394L4164,5420L4267,5420L4267,5394L4417,5394L4417,5420L4784,5420L4784,5394L4934,5394L4934,5420L5297,5420L5297,5399L5375,5399L5375,5491L5407,5491L5407,5470L5480,5470L5480,5459L5582,5459L5582,5491L5480,5491L5480,5569L5524,5569L5524,5597L5647,5597L5647,5576L5709,5576L5709,5597L6074,5597L6074,5576L6231,5576L6231,5597L6408,5597L6408,5675L5960,5675L5960,5905L6073,5905L6073,5879L6156,5879L6156,5894L6195,5894L6195,5905L6235,5905L6236,5877L6281,5877L6281,5905L6354,5905L6355,5877L6408,5877L6408,5905L6966,5905L6966,5888L6999,5888L6999,5883L7072,5883L7072,5905L7369,5905L7369,5883L7441,5883L7441,5905L7477,5905L7477,5883L7549,5883L7549,5905L7817,5905L7817,5866L7828,5866L7828,5645L8190,5645L8190,5618L8257,5618L8257,5645L8390,5645L8389,5647L8558,5816L8647,5727L8629,5709L8657,5681L8661,5678L8665,5681L8678,5695L8692,5681L8675,5664L8688,5650L8692,5647L8693,5645L8706,5632L8719,5645L8720,5647L8724,5650L8802,5572L8673,5442L8499,5268L8481,5251L8452,5221L8402,5171L8393,5180L8360,5147L8352,5156L8262,5066L8269,5059L8171,4960L8235,4899L8296,4960L8396,5059L8402,5066L8431,5094L8558,5221L8574,5205L8575,5203L8623,5251L8605,5268L8726,5389L8845,5268L8892,5221L8907,5205L8961,5259L8952,5268L8832,5389L8779,5442L8914,5577L8845,5647L8797,5695L8784,5709L8766,5727L8590,5905L8574,5922L8361,5709L7889,5709L7889,5975L5896,5977L5896,5805L5629,5805L5629,5977L4417,5978L4355,5978L4355,5742L4029,5742L4029,5753L3990,5753L3990,5742L3859,5742L3859,5759L3836,5759L3836,5742L3382,5742L3382,5857L3314,5857L3314,5597L1416,5600L735,5600L735,5271L464,5271ZM3409,5420L3201,5420L3201,5448L3157,5448L3157,5420L2744,5420L2744,5448L2655,5448L2655,5420L2242,5420L2242,5448L2198,5448L2198,5420L1494,5416L1494,5444L1455,5444L1455,5416L1416,5416L1416,5533L1454,5533L1454,5509L1488,5509L1488,5533L1649,5533L1649,5521L1688,5522L1688,5533L1931,5533L1931,5419L2022,5420L2022,5533L2512,5533L2512,5520L2525,5520L2525,5533L2961,5533L2961,5509L3118,5509L3118,5498L3157,5503L3409,5503L3409,5420ZM5884,5675L5610,5675L5610,5702L5521,5702L5521,5675L5375,5675L5375,5702L5331,5702L5331,5675L5117,5675L5117,5702L5073,5702L5073,5675L4974,5675L4974,5702L4930,5702L4930,5675L4787,5675L4787,5702L4743,5702L4743,5675L4601,5675L4601,5702L4556,5702L4556,5675L4417,5675L4417,5905L5565,5905L5565,5741L5872,5741L5872,5729L5884,5729L5884,5675ZM3987.43,5487L3987,5675L4342,5675L4342,5597L5300,5597L5300,5487L5161,5487L5161,5515L5117,5515L5117,5498L5078,5498L5078,5487L4774,5487L4774,5515L4685,5515L4685,5487L4342,5487L4342,5515L4298,5515L4298,5487L3987.43,5487ZM986,2643L977,2643L978,2641L1003,2575L1131,2238L1138,2219L1140,2212L1151,2185L1157,2169L1186,2092L1192,2076L1203,2049L1209,2033L1211,2027L1261,1989L1299,2027L1304,2033L1320,2049L1336,2033L1379,2076L1286,2169L1301,2185L1258,2228L1249,2219L1243,2212L1236,2219L1219,2219L1219,2238L1079,2575L1346,2575L1346,2668L1246,2668L1246,2757L986,2757L986,2643ZM5495,2071L5217,2071L5217,1615L5535,1615L5535,1637L5568,1637L5568,1615L5633,1615L5633,1438L5865,1438L5865,1340L5893,1340L5893,1260L5969,1252L5976,1260L5979,1263L6057,1340L6153,1436L6243,1527L6391,1674L6461,1744L6472,1756L6535,1819L6555,1838L6675,1958L6670,1964L6618,2016L6561,1964L6566,1958L6577,1948L6484,1862L6464,1882L6445,1862L6421,1838L6441,1819L6378,1756L6359,1775L6339,1756L6327,1744L6347,1724L6297,1674L6223,1674L6223,1856L6250,1856L6250,1901L6223,1901L6223,2171L6143,2171L6143,1527L6053,1436L5983,1436L5983,1459L5911,1459L5911,1438L5892,1438L5892,1907L5633,1907L5633,1637L5632,2069L5714,2069L5714,2240L5497,2240L5497,2193L5495,2193L5495,2071ZM3568,4127L3568,3668L3828,3668L3828,3467L3822,3467L3822,3422L3901,3422L3901,3467L3895,3467L3895,3541L4273,3541L4273,3897L3895,3897L3895,4230L3901,4230L3901,4276L3822,4276L3822,4230L3828,4230L3828,4128L3568,4127ZM2621,1769L2599,1769L2599,1694L2636,1694L2626,1443L2625,1404L2623,1352L2621,1286L2621,1285L2618,1211L3927,1211L4195,1285L4199,1286L4342,1326L4342,1395L4367,1395L4367,1464L4349,1464L4349,1652L4084,1652L4084,1464L4083,1464L4083,1447L4273,1447L4273,1384L4058,1326L3912,1286L3912,1306L3826,1306L3826,1285L3637,1286L3637,1306L3547,1306L3547,1285L3390,1285L3390,1324L3379,1324L3379,2171L3310,2171L3310,1754L3194,1754L3194,1732L2983,1732L2983,1308L2917,1308L2917,1286L2868,1286L2868,1352L2699,1352L2699,1404L2710,1404L2710,1443L2699,1443L2699,2199L2621,2199L2621,1769Z"
            style={{
              fill: 'rgb(153,153,153)',
              stroke: 'rgb(153,153,153)',
              strokeWidth: '0.83px',
            }}
          />
        </g>
      </g>
      <g id="foh_outline">
        <g transform="matrix(0.12,0,0,0.12,0,106.28)">
          <path
            d="M2776,3558L2735,3517L2735,3278L3439,2573L3827,2573L3827,2607L3815,2607L3815,2629L3822,2629L3822,2633L3907,2633L3907,2594L3893,2594L3893,2573L4518,2574L4518,3257L4322,3558L3893,3558L3893,3529L3895,3529L3895,3487L3818,3487L3818,3517L3826,3517L3826,3558L2776,3558"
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
        <g transform="matrix(0.12,0,0,0.12,0,148.28)">
          <path
            d="M4942,2909L5293,3314L5547,3375L5547,3333L5558,3333L5558,3305L5633,3305L5633,3396L6304,3557L6436,3425L6436,2757L5887,2224L5647,2224L5647,2253L5633,2253L5633,2298L5558,2298L5558,2278L5547,2278L5547,2224L4942,2224L4942,2909"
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
      <g id="foh_outline2">
        <g transform="matrix(0.12,0,0,0.12,0,82.16)">
          <path
            d="M3911,4267L3996,4267L3996,4208L4612,4314L5109,4270L5127,4273L6426,4585L7108,4749L7398,4637L7403,4651L7472,4624L7459,4591L7431,4602L7124,4294L7133,4284L7092,4243L7079,4257L7111,4290L7102,4299L6638,4188L6638,3563L6684,3517L6694,3527L6721,3499L6712,3490L6785,3416L6811,3441L6829,3423L6804,3397L6806,3395L6766,3356L6854,3268L7205,3239L7257,3290L7584,3161L7502,2848L7527,2823L7529,2825L7556,2798L7507,2749L7482,2774L7403,2477L7401,2473L7399,2470L7159,2353L7038,2110L6818,2086L6820,2065L6840,2046L6793,1999L6730,2061L6717,2049L6702,2064L6701,2074L6509,2054L6359,1904L6368,1894L6341,1867L6331,1876L6184,1729L6223,1690L6223,1583L6143,1583L6143,1660L6129,1674L6107,1652L3396,1652L3396,1611L3379,1611L3379,1583L3310,1583L3310,1652L3051,1654L3051,1910L3121,1910L3121,2427L3051,2427L3051,2567L3085,2602L3087,2600L3262,2775L2697,3340L2408,3340L2408,3249L2415,3249L2415,3210L2449,3210L2449,3193L2422,3193L2422,3139L2406,3139L2406,3049L2045,3049L2062,3187L2036,3187L2036,3216L2053,3216L2066,3215L2101,3505L1309,3659L1292,3659L1292,3645L1244,3645L1244,4193L1950,4193L1950,4223L2027,4223L2027,4193L3911,4193L3911,4267"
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
        <g transform="matrix(0.12,0,0,0.12,0,238.4)">
          <path
            d="M8173,3068L8234,3011L8206,2984L8552,2210L8112,1782L8096,1798L8086,1789L8002,1821L7345,2075L7345,2156L7171,2308L7095,2308L7095,2493L7178,2493L7178,2680L7260,2762L7189,2833L7598,3239L7606,3235L7611,3248L7880,3144L8146,3041L8173,3068"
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
      <g transform="matrix(0,-0.12,-0.12,0,709.68,426.92)">
        <g id="_1A_Leaseline">
          <path
            d="M1213,4678L1242,4678L1242,4695L1213,4695L1213,4678"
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
      <g id="_0_FOH-Corridor1">
        <g transform="matrix(0.12,0,0,0.12,0,-122.2)">
          <path
            d="M2054,4314L2520,4368L2780,4107L2780,3757L2681,3667L2204,3667L2062,3809L1962,4136L1983,4142L1959,4209L2076,4245L2054,4314"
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
        <g transform="matrix(0.12,0,0,0.12,0,242.36)">
          <path
            d="M1427,2426L1556,2734L2508,2734L2509,2512L2259,2263L1427,2426"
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
        <g transform="matrix(0.12,0,0,0.12,0,276.44)">
          <path
            d="M2790,2305L2790,2409L2835,2409L2835,2445L3731,2445L3731,2268L2835,2268L2835,2305L2790,2305"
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
        <g transform="matrix(0.12,0,0,0.12,0,263.96)">
          <path
            d="M4430,2603L4714,2652L5116,2616L5235,2541L4910,2165L4504,2244L4364,2462L4430,2603"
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
        <g transform="matrix(0.12,0,0,0.12,0,344.24)">
          <path
            d="M5607,2021L5600,2050L5621,2055L5615,2083L6322,2252L6364,2078L5659,1896L5653,1923L5631,1918L5607,2021"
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
        <g transform="matrix(-0.027766,0.116744,0.116744,0.027766,805.823,-238.046)">
          <path
            d="M6812.55,1675.59L7002.71,1675.59L7003.27,2062.21L6812.58,1995.28L6812.55,1675.59"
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
        <g transform="matrix(0.12,0,0,0.12,0,237.08)">
          <path
            d="M8009,2942L7759,3036L7388,2665L7388,2334L7566,2156L7949,2005L8323,2289L8122,2738L7960,2798L8009,2942"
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
        <g transform="matrix(0.12,0,0,0.12,0,-61)">
          <path
            d="M6776,4334L7201,4298L7217,4284L7205,4272L7047,4025L6954,3986L6865,3845L6762,3780L6629,3435L5596,3191L5565,3320L5647,3339L5622,3444L5541,3425L5510,3554L6149,3707L6776,4334"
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
        <g transform="matrix(0.12,0,0,0.12,0,-156.88)">
          <path
            d="M3372,3959L3368,4365L4877,4362L5023,4049L4816,3959L3372,3959"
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
      <g id="_1A_Leaseline1">
        <g transform="matrix(0,-0.12,-0.12,0,669.66,709.1)">
          <path
            d="M2175.5,3244.5L2297.5,3244.5L2297.5,3443.5L2175.5,3443.5L2175.5,3244.5"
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
        <g transform="matrix(0.12,0,0,0.12,0,39.44)">
          <path
            d="M2045,3405L2137,3405L2137,3283L2030,3283L2030,3284L2034,3315L2045,3405"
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
        <g transform="matrix(0,-0.12,-0.12,0,685.8,725.24)">
          <path
            d="M2310,3309L2432,3309L2432,3379L2310,3379L2310,3309"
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
        <g transform="matrix(0.084289,0.0854129,0.0854129,-0.084289,111.139,138.299)">
          <path
            d="M7404.88,1726.09L7511.65,1726.09L7582.71,1887.79L7404.52,1886.61L7404.88,1726.09"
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
      <g id="_0_FOH-Corridor2">
        <g transform="matrix(0.0838487,0.0858451,0.0858451,-0.0838487,-202.555,466.429)">
          <path
            d="M2812.44,3462.23L2932.66,3462.23L2929.41,3677.87L2810.64,3675.06L2812.44,3462.23"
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
        <g transform="matrix(0.12,0,0,0.12,0,-164.2)">
          <path
            d="M5330,4384L5268,4224L5449,4001"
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
        <g transform="matrix(0.12,0,0,0.12,0,97.52)">
          <path
            d="M4642,3286L4676,3286L4676,3328L4784,3328L4784,3286L4817,3286L4817,2964L4730,2876L4642,2964L4642,3286"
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
        <g transform="matrix(0,-0.12,-0.12,0,1078.56,1369.76)">
          <path
            d="M6632,2350L6754,2350L6754,2240L6632,2240L6632,2350"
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
      <g id="_0_BG-LAYER">
        <g transform="matrix(0.12,0,0,0.12,0,12.44)">
          <path
            d="M677,5753L735,5753L735,5708L464,5708L464,3744L843,3365L1238,3381L1238,3070L1103,3070L905,2825L1211,2020L1587,1731L1854,1526L2247,1428L2352,1737L2482,1687L2636,1687L2618,1204L3927,1204L4630,1398L4630,1714L4730,1714L4730,1669L4674,1669L4674,1362L3933,1160L2692,1159L2574,1178L2592,1646L2465,1646L2377,1680L2279,1374L1835,1483L1170,1988L850,2833L1075,3116L1164,3116L1165,3337L834,3319L422,3728L417,5754L677,5753"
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
        <g transform="matrix(0.12,0,0,0.12,0,53)">
          <path
            d="M4730,1331L4730,1376L4829,1376L4827,1027L5893,915L5969,907L6675,1613L6694,1633L6738,1890L6911,1965L7062,1873L7328,2060L7483,2266L7626,2384L7685,2433L7837,2670L8107,2947L8153,2993L8112,3327L8562,3765L8607,3664L9537,4600L8914,5232L8763,5386L8574,5577L8512,5632L735,5632L735,5415L677,5415L668,5707L988,5709L1080,5692L1264,5698L1439,5709L1713,5730L2097,5689L2371,5713L2747,5699L3047,5637L8382,5637L8528,5674L8823,5442L9579,4686L9616,4574L8588,3582L8525,3719L8159,3355L8199,2972L7158,1761L6906,1918L6774,1860L6739,1648L6750,1622L5983,845L4917,957L4781,989L4784,1032L4784,1331L4730,1331"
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
      <g id="_0_BOH-Corridor">
        <g transform="matrix(-0.0848528,-0.0848528,-0.0848528,0.0848528,1762.05,537.586)">
          <path
            d="M6783.27,4309.5L6849.73,4309.5"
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
        <g transform="matrix(-0.0848528,-0.0848528,-0.0848528,0.0848528,1844.8,752.1)">
          <path
            d="M7496.85,3558.5L7566.15,3558.5"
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
        <g transform="matrix(0.12,0,0,0.12,0,6.08)">
          <path
            d="M5558,3483L5633,3483"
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
        <g transform="matrix(0.12,0,0,0.12,0,247.76)">
          <path
            d="M5558,2476L5633,2476"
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
      <g transform="matrix(0.110185,0.0475309,0.0475309,-0.110185,-145.238,561.967)">
        <g id="_1A_Leaseline2">
          <path
            d="M4988.18,4014.51L5099.27,4014.51L5102.82,4180.49L4992.65,4180.89L4988.18,4014.51"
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
      <g id="_1A_Leaseline3">
        <g transform="matrix(0.12,0,0,0.12,0,207.44)">
          <path
            d="M3820,2644L3895,2644"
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
        <g transform="matrix(-0.12,0,0,0.12,926.76,2.48)">
          <path
            d="M3822,3498L3901,3498"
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
        <g transform="matrix(-0.12,0,0,0.12,475.08,432.8)">
          <path
            d="M1947,1705L2012,1705"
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
      <g transform="matrix(0.12,0,0,0.12,0,265.4)">
        <g id="_1A_Leaseline4">
          <path
            d="M7260,2537L7178,2455L7178,2268"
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
      <g id="_1A_Leaseline5">
        <g transform="matrix(0,0.12,0.12,0,-133.5,-23.74)">
          <path
            d="M2792.5,4233.5L3309.5,4233.5L3309.5,4093.5L2792.5,4093.5L2792.5,4233.5"
            style={{
              fill: 'rgb(219,219,219)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 3,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,94.0477,151.029)">
          <path
            d="M7242.44,1852.74L7441.85,1852.74L7442.56,2013.26L7243.15,2013.26L7242.44,1852.74"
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
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,80.0853,156.777)">
          <path
            d="M7162.15,1968.89L7290.85,1968.89L7291.55,2129.4L7161.45,2129.4L7162.15,1968.89"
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
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,1.47516,103.439)">
          <path
            d="M7323.78,2921.79L7448.23,2921.79L7564.19,3186.24L7463.78,3244.23L7323.78,2921.79"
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
      <g transform="matrix(-0.114747,-0.0351165,-0.0351165,0.114747,537.775,-52.7927)">
        <g id="_1A_Leaseline6">
          <path
            d="M1561.69,4063.5L1804.31,4063.5"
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
      <g transform="matrix(-0.050795,0.108719,0.108719,0.050795,319.95,-280.383)">
        <g id="_1A_Leaseline7">
          <path
            d="M3956.08,4297.31L4225.39,4297.31L4663.92,3358.7L4443.77,3255.84L3956.08,4297.31"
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
      <g id="_1A_Leaseline8">
        <g transform="matrix(0,-0.12,-0.12,0,266.4,836.84)">
          <path
            d="M900,778L1277,778L1277,1485L900,1485L900,778"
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
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,186.379,30.9612)">
          <path
            d="M8843.43,1375.45L9027.28,1375.45L9027.28,1632.84L8842.72,1633.55L8843.43,1375.45"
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
        <g transform="matrix(0.12,0,0,0.12,0,-215.2)">
          <path
            d="M6701,4552L6702,4542L6717,4527L6730,4539L6890,4379L6867,4356L6888,4334L6912,4358L6942,4327L6873,4258L6833,4298"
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
      <g transform="matrix(0.12,0,0,0.12,0,587.48)">
        <g id="_1A_Leaseline9">
          <path
            d="M3836,960L3836,943L3382,943L3382,1058L3314,1058L3314,1178L4355,1178L4355,943L4029,943L4029,954L3990,954L3990,943L3859,943L3859,960L3836,960"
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
      <g id="_1A_Leaseline10">
        <g transform="matrix(0,-0.12,-0.12,0,327.9,898.34)">
          <path
            d="M1412.5,972.5L1789.5,972.5L1789.5,1290.5L1412.5,1290.5L1412.5,972.5"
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
        <g transform="matrix(0,-0.12,-0.12,0,362.7,933.14)">
          <path
            d="M1702.5,1000.5L2079.5,1000.5L2079.5,1262.5L1702.5,1262.5L1702.5,1000.5"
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
        <g transform="matrix(0,-0.12,-0.12,0,403.56,974)">
          <path
            d="M2043,922L2420,922L2420,1341L2043,1341L2043,922"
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
      <g id="_1A_Leaseline11">
        <g transform="matrix(0,-0.12,-0.12,0,243.18,742.7)">
          <path
            d="M377.5,1291.5L821.5,1291.5L821.5,1562.5L377.5,1562.5L377.5,1291.5"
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
        <g transform="matrix(0,-0.12,-0.12,0,481.38,1051.46)">
          <path
            d="M2688.5,1568.5L3068.5,1568.5L3068.5,697.5L2688.5,697.5L2688.5,1568.5"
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
        <g transform="matrix(0.12,0,0,0.12,0,583.28)">
          <path
            d="M7889,945L8361,945L8574,1158L8512,1211L7889,1211L7889,945"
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
        <g transform="matrix(0.0851677,-0.0845368,-0.0845368,-0.0851677,458.692,1549.63)">
          <path
            d="M8972.73,1559.54L9162.94,1559.54L9162.69,1819.05L8971.06,1820.46L8972.73,1559.54"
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
      <g id="_1A_Leaseline12">
        <g transform="matrix(0.12,0,0,0.12,0,43.88)">
          <path
            d="M6738,1966L6911,2041L7062,1949L7328,2136L7483,2342L7685,2509L7837,2746L8153,3069L8112,3403L8562,3841L8607,3740L9537,4676L8574,5653L8567,5659L8540,5682L8512,5708L735,5709L735,5446L464,5446L464,3482L843,3103L1238,3119L1237,2808L1103,2808L905,2563L1211,1758L1854,1264L2247,1166L2352,1475L2482,1425L2636,1425L2618,942L3927,942L4630,1136L4630,1452L4829,1452L4827,1103L5969,983L6694,1709L6738,1966"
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
        <g transform="matrix(0,-0.12,-0.12,0,814.98,1410.02)">
          <path
            d="M5676.5,1162.5L5848.5,1162.5L5848.5,895.5L5676.5,895.5L5676.5,1162.5"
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
        'FF-09',
        <g id="FF-09" transform="matrix(0.12,0,0,0.12,0,188.6)">
          <path
            d="M3065,2872L3310,2872L3310,2573L3051,2573L3051,2831L3065,2831L3065,2872"
            style={{
              fill: getUnitFillColor('FF-09'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-09') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-09') ? 9 : 7,
              ...getHighlightStyles('FF-09'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFR-04',
        <g id="FFR-04" transform="matrix(0.12,0,0,0.12,0,-78.28)">
          <path
            d="M5112,3870L5243,4001L6038,4001L6075,3847L5330,3668L5173,3728L5112,3870"
            style={{
              fill: getUnitFillColor('FFR-04'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFR-04') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFR-04') ? 9 : 7,
              ...getHighlightStyles('FFR-04'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-56',
        <g id="FF-56" transform="matrix(0.12,0,0,0.12,0,262.16)">
          <path
            d="M6136,2567L6304,2608L6436,2476L6436,2224L6143,2224L6143,2537L6136,2567"
            style={{
              fill: getUnitFillColor('FF-56'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-56') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-56') ? 9 : 7,
              ...getHighlightStyles('FF-56'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-66',
        <g id="FF-66" transform="matrix(0.12,0,0,0.12,0,211.28)">
          <path
            d="M6638,2583L6638,2719L6687,2719L6687,2706L6718,2706L6718,2719L7095,2719L7095,2537L7009,2537L7009,2583L6638,2583"
            style={{
              fill: getUnitFillColor('FF-66'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-66') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-66') ? 9 : 7,
              ...getHighlightStyles('FF-66'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-81A',
        <g id="FF-81A" transform="matrix(0.12,0,0,0.12,0,414.56)">
          <path
            d="M5109,1500L4859,1522L4859,2036L4934,2036L4934,2062L5117,2062L5117,1545L5124,1515L5108,1511L5111,1500L5109,1500"
            style={{
              fill: getUnitFillColor('FF-81A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-81A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-81A') ? 9 : 7,
              ...getHighlightStyles('FF-81A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-81C',
        <g id="FF-81C" transform="matrix(0.12,0,0,0.12,0,414.44)">
          <path
            d="M4350,1500L4342,1530L4342,1973L4365,1973L4365,1995L4342,1995L4342,2037L4417,2037L4417,2063L4601,2063L4601,1561L4605,1544L4350,1500"
            style={{
              fill: getUnitFillColor('FF-81C'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-81C') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-81C') ? 9 : 7,
              ...getHighlightStyles('FF-81C'),
            }}
          />
        </g>
      )}
      <g transform="matrix(0.12,0,0,0.12,0,417.2)">
        <g id="FF-81B-Unit">
          <path
            d="M4859,1500L4612,1522L4605,1521L4601,1538L4601,2040L4784,2040L4784,2014L4859,2014L4859,1500"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: '0.83px',
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }}
          />
        </g>
      </g>
      {renderUnitWithTooltip(
        'FF-18A',
        <g id="FF-18A" transform="matrix(0.12,0,0,0.12,0,170.48)">
          <path
            d="M3893,2994L3893,3023L4090,3023L4090,2573L3895,2573L3895,2906L3901,2906L3901,2952L3895,2952L3895,2994L3893,2994"
            style={{
              fill: getUnitFillColor('FF-18A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-18A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-18A') ? 9 : 7,
              ...getHighlightStyles('FF-18A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-66B',
        <g id="FF-66B" transform="matrix(0.12,0,0,0.12,0,171.32)">
          <path
            d="M6823,2686L6811,2698L6785,2673L6712,2747L6721,2756L6694,2784L6684,2774L6638,2820L6638,2916L7009,2916L7009,2872L6823,2686"
            style={{
              fill: getUnitFillColor('FF-66B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-66B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-66B') ? 9 : 7,
              ...getHighlightStyles('FF-66B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-67',
        <g id="FF-67" transform="matrix(0.12,0,0,0.12,0,293.6)">
          <path
            d="M6638,2211L6638,2033L7095,2033L7095,2109L7100,2109L7100,2148L7095,2148L7095,2254L7201,2361L7189,2373L7234,2417L7131,2520L7092,2481L7079,2495L7086,2503L7110,2526L7111,2528L7102,2537L6638,2426L6638,2336L6748,2336L6748,2254L6772,2254L6772,2213L6747,2213L6747,2214L6661,2214L6661,2211L6638,2211"
            style={{
              fill: getUnitFillColor('FF-67'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-67') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-67') ? 9 : 7,
              ...getHighlightStyles('FF-67'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-67',
        <g id="FFT-67" transform="matrix(0.12,0,0,0.12,0,272.48)">
          <path
            d="M7095,2285L7100,2285L7100,2324L7095,2324L7095,2430L7201,2537L7260,2478L7178,2396L7178,2209L7095,2209L7095,2285"
            style={{
              fill: getUnitFillColor('FFT-67'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-67') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-67') ? 9 : 7,
              ...getHighlightStyles('FFT-67'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-22',
        <g id="FF-22" transform="matrix(0.12,0,0,0.12,0,158.36)">
          <path
            d="M3568,2622L3568,3124L3310,3124L3310,3017L3349,3017L3349,2911L3310,2911L3310,2573L3568,2573L3568,2622"
            style={{
              fill: getUnitFillColor('FF-22'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-22') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-22') ? 9 : 7,
              ...getHighlightStyles('FF-22'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-13',
        <g id="FF-13" transform="matrix(0.12,0,0,0.12,0,24.8)">
          <path
            d="M3828,3357L3822,3357L3822,3308L3815,3308L3815,3286L3827,3286L3827,3252L3568,3252L3568,3558L3828,3558L3828,3357"
            style={{
              fill: getUnitFillColor('FF-13'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-13') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-13') ? 9 : 7,
              ...getHighlightStyles('FF-13'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-83',
        <g id="FF-83" transform="matrix(0.12,0,0,0.12,0,435.92)">
          <path
            d="M3568,2116L3639,2116L3639,2139L3920,2139L3920,1679L3908,1679L3908,1358L3897,1358L3897,1319L3911,1319L3911,1245L3568,1245L3568,1779L3596,1779L3596,1801L3568,1801L3568,2116"
            style={{
              fill: getUnitFillColor('FF-83'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-83') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-83') ? 9 : 7,
              ...getHighlightStyles('FF-83'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-25C',
        <g id="FF-25C" transform="matrix(0.12,0,0,0.12,0,-295.12)">
          <path
            d="M1261,4545L1320,4605L1336,4589L1379,4632L1363,4648L1897,5182L2150,4929L2147,4932L1587,4294L1261,4545"
            style={{
              fill: getUnitFillColor('FF-25C'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-25C') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-25C') ? 9 : 7,
              ...getHighlightStyles('FF-25C'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-01A',
        <g id="FF-01A" transform="matrix(0.12,0,0,0.12,0,240.44)">
          <path
            d="M597,2657L1244,2657L1244,2356L736,2356L736,2545L575,2545L575,2590L597,2590L597,2657"
            style={{
              fill: getUnitFillColor('FF-01A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-01A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-01A') ? 9 : 7,
              ...getHighlightStyles('FF-01A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-01B',
        <g id="FF-01B" transform="matrix(0.12,0,0,0.12,0,338.48)">
          <path
            d="M533,2195L986,2195L986,2356L1248,2356L1248,2057L1244,2057L1244,1840L575,1840L575,2112L545,2112L545,2151L533,2151L533,2195"
            style={{
              fill: getUnitFillColor('FF-01B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-01B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-01B') ? 9 : 7,
              ...getHighlightStyles('FF-01B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-01C',
        <g id="FF-01C" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M986,2139L1427,2139L1427,2116L1502,2116L1502,1574L1248,1574L1248,1873L986,1873L986,2139"
            style={{
              fill: getUnitFillColor('FF-01C'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-01C') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-01C') ? 9 : 7,
              ...getHighlightStyles('FF-01C'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-07',
        <g id="FF-07" transform="matrix(0.12,0,0,0.12,0,-7.72)">
          <path
            d="M2838,3630L2997,3789L3262,3524L3087,3349L3085,3351L3059,3324L3051,3316L3051,3292L3017,3292L2920,3389L2938,3408L2928,3417L2965,3454L2966,3453L2990,3477L2838,3630"
            style={{
              fill: getUnitFillColor('FF-07'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-07') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-07') ? 9 : 7,
              ...getHighlightStyles('FF-07'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-05',
        <g id="FF-05" transform="matrix(0.12,0,0,0.12,0,60.56)">
          <path
            d="M2729,3013L2750,2992L2767,3009L2778,2999L2814,3035L2813,3036L2997,3220L2697,3520L2408,3520L2408,3429L2415,3429L2415,3390L2449,3390L2449,3373L2422,3373L2422,3319L2406,3319L2406,3095L2404,3095L2404,3013L2729,3013"
            style={{
              fill: getUnitFillColor('FF-05'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-05') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-05') ? 9 : 7,
              ...getHighlightStyles('FF-05'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-26',
        <g id="FF-26" transform="matrix(0.12,0,0,0.12,0,-395.68)">
          <path
            d="M2868,4680L2868,4746L2699,4746L2699,4798L2710,4798L2710,4837L2699,4837L2699,5627L2715,5627L2715,5634L3310,5634L3310,5148L3194,5148L3194,5126L2983,5126L2983,4702L2917,4702L2917,4680L2868,4680"
            style={{
              fill: getUnitFillColor('FF-26'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-26') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-26') ? 9 : 7,
              ...getHighlightStyles('FF-26'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-10',
        <g id="FF-10" transform="matrix(0.12,0,0,0.12,0,149.96)">
          <path
            d="M2735,3153L2735,2914L3075,2573L3145,2643L3310,2643L3310,2895L3051,2895L3051,3181L3026,3181L3026,3194L2776,3194L2735,3153"
            style={{
              fill: getUnitFillColor('FF-10'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-10') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-10') ? 9 : 7,
              ...getHighlightStyles('FF-10'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-25D',
        <g id="FF-25D" transform="matrix(0.12,0,0,0.12,0,-361.48)">
          <path
            d="M1587,4847L2147,5485L2150,5482L2574,5353L2624,5353L2624,5320L2621,5320L2621,4878L2599,4878L2599,4803L2482,4803L2352,4853L2247,4544L1855,4642L1587,4847"
            style={{
              fill: getUnitFillColor('FF-25D'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-25D') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-25D') ? 9 : 7,
              ...getHighlightStyles('FF-25D'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-18',
        <g id="FF-18" transform="matrix(0.12,0,0,0.12,0,170.48)">
          <path
            d="M4088,3023L4322,3023L4407,2892L4297,2782L4297,2573L4090,2573L4090,3023"
            style={{
              fill: getUnitFillColor('FF-18'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-18') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-18') ? 9 : 7,
              ...getHighlightStyles('FF-18'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-18B',
        <g id="FF-18B" transform="matrix(0.12,0,0,0.12,0,141.8)">
          <path
            d="M4297,3021L4407,3131L4518,2961L4518,2704L4273,2704L4273,2748L4297,2748L4297,3021"
            style={{
              fill: getUnitFillColor('FF-18B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-18B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-18B') ? 9 : 7,
              ...getHighlightStyles('FF-18B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-78A',
        <g id="FF-78A" transform="matrix(0.12,0,0,0.12,0,431.24)">
          <path
            d="M5634,1935L5892,1935L5892,1583L5901,1550L5643,1488L5633,1529L5634,1935"
            style={{
              fill: getUnitFillColor('FF-78A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-78A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-78A') ? 9 : 7,
              ...getHighlightStyles('FF-78A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-56A',
        <g id="FF-56A" transform="matrix(0,-0.12,-0.12,0,1079.52,1271.96)">
          <path
            d="M6191,2560L6388,2560L6388,2853L6191,2853L6191,2560"
            style={{
              fill: getUnitFillColor('FF-56A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-56A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-56A') ? 9 : 7,
              ...getHighlightStyles('FF-56A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-34C',
        <g id="FF-34C" transform="matrix(0.12,0,0,0.12,0,-301.48)">
          <path
            d="M5217,4838L5233,4838L5233,4849L5497,4849L5497,4802L5495,4802L5495,4680L5217,4680L5217,4838"
            style={{
              fill: getUnitFillColor('FF-34C'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-34C') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-34C') ? 9 : 7,
              ...getHighlightStyles('FF-34C'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-82A',
        <g id="FF-82A">
          <g transform="matrix(0.12,0,0,0.12,0,407.12)">
            <path
              d="M3987,2124L4092,2124L4092,2098L4164,2098L4164,1560L4171,1530L3996,1500L3996,1572L3999,1572L3999,1920L3988,1920L3987,2124"
              style={{
                fill: getUnitFillColor('FF-82A'),
                fillRule: 'nonzero',
                stroke: isHighlighted('FF-82A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
                strokeWidth: isHighlighted('FF-82A') ? 9 : 7,
                ...getHighlightStyles('FF-82A'),
              }}
            />
          </g>
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-82',
        <g id="FF-82">
          <g transform="matrix(0.12,0,0,0.12,0,410.72)">
            <path
              d="M4164,2068L4164,2094L4267,2094L4267,2068L4342,2068L4342,1561L4350,1531L4171,1500L4164,1530L4164,2068"
              style={{
                fill: getUnitFillColor('FF-82'),
                fillRule: 'nonzero',
                stroke: isHighlighted('FF-82') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
                strokeWidth: isHighlighted('FF-82') ? 9 : 7,
                ...getHighlightStyles('FF-82'),
              }}
            />
          </g>
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-85',
        <g id="FF-85" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M3051,2139L3237,2139L3237,2110L3311,2110L3311,1574L3051,1574L3051,2139"
            style={{
              fill: getUnitFillColor('FF-85'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-85') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-85') ? 9 : 7,
              ...getHighlightStyles('FF-85'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-25B',
        <g id="FF-25B" transform="matrix(0.12,0,0,0.12,0,-220.24)">
          <path
            d="M1346,4507L1079,4507L1219,4170L1219,4151L1236,4151L1243,4144L1258,4160L1301,4117L1286,4101L1363,4024L1897,4558L1894,4561L1812,4828L1567,4753L1494,4753L1494,4573L1346,4573L1346,4507"
            style={{
              fill: getUnitFillColor('FF-25B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-25B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-25B') ? 9 : 7,
              ...getHighlightStyles('FF-25B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-84',
        <g id="FF-84" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M3390,2139L3568,2139L3568,1574L3327,1574L3327,1585L3311,1585L3311,2111L3390,2111L3390,2139"
            style={{
              fill: getUnitFillColor('FF-84'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-84') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-84') ? 9 : 7,
              ...getHighlightStyles('FF-84'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-87',
        <g id="FF-87" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M2535,2139L2722,2139L2722,2116L2793,2116L2793,1777L2746,1777L2746,1675L2793,1675L2793,1574L2552,1574L2552,1585L2535,1585L2535,2139"
            style={{
              fill: getUnitFillColor('FF-87'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-87') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-87') ? 9 : 7,
              ...getHighlightStyles('FF-87'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-89',
        <g id="FF-89" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M2012,2139L2191,2139L2191,2119L2277,2119L2277,1574L2027,1574L2027,1604L2012,1604L2012,2139"
            style={{
              fill: getUnitFillColor('FF-89'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-89') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-89') ? 9 : 7,
              ...getHighlightStyles('FF-89'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-59',
        <g id="FF-59" transform="matrix(0.12,0,0,0.12,0,231.92)">
          <path
            d="M5633,2699L5633,2608L5635,2608L5635,2563L5633,2563L5633,2325L5864,2325L5864,2393L5892,2393L5892,2724L5883,2759L5633,2699"
            style={{
              fill: getUnitFillColor('FF-59'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-59') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-59') ? 9 : 7,
              ...getHighlightStyles('FF-59'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-32',
        <g id="FF-32" transform="matrix(0.12,0,0,0.12,0,-390.76)">
          <path
            d="M4342,5550L4363,5550L4363,5593L4601,5593L4601,5356L4580,5356L4580,5327L4601,5327L4601,5074L4630,5074L4630,4758L4342,4680L4342,4748L4367,4748L4367,4817L4349,4817L4349,5005L4342,5005L4342,5550"
            style={{
              fill: getUnitFillColor('FF-32'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-32') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-32') ? 9 : 7,
              ...getHighlightStyles('FF-32'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-10',
        <g id="FFT-10" transform="matrix(0.12,0,0,0.12,0,239.12)">
          <path
            d="M2269,2287L2519,2538L2519,2763L2658,2763L2658,2520L2400,2261L2269,2287"
            style={{
              fill: getUnitFillColor('FFT-10'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-10') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-10') ? 9 : 7,
              ...getHighlightStyles('FFT-10'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-47',
        <g id="FFT-47" transform="matrix(0.0846866,0.0850187,0.0850187,-0.0846866,24.8191,38.9668)">
          <path
            d="M7968.85,3064.81L8330.18,3064.81L8330.02,3148.25L8005.46,3146.9L7968.85,3064.81"
            style={{
              fill: getUnitFillColor('FFT-47'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-47') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-47') ? 9 : 7,
              ...getHighlightStyles('FFT-47'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-62',
        <g id="FFT-62" transform="matrix(0.12,0,0,0.12,0,-76.6)">
          <path
            d="M3482,3949L3482,3871L3568,3787L3568,3706L3735,3706L3735,3949L3482,3949"
            style={{
              fill: getUnitFillColor('FFT-62'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-62') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-62') ? 9 : 7,
              ...getHighlightStyles('FFT-62'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-86',
        <g id="FF-86" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M2864,2139L3051,2139L3051,1574L2793,1574L2793,2116L2864,2116L2864,2139"
            style={{
              fill: getUnitFillColor('FF-86'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-86') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-86') ? 9 : 7,
              ...getHighlightStyles('FF-86'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-33',
        <g id="FF-33" transform="matrix(0.12,0,0,0.12,0,-343.48)">
          <path
            d="M4859,4933L4859,4680L4601,4680L4601,4933L4609,4933L4609,4962L4601,4962L4601,5199L4859,5199L4859,4962L4850,4962L4850,4933L4859,4933"
            style={{
              fill: getUnitFillColor('FF-33'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-33') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-33') ? 9 : 7,
              ...getHighlightStyles('FF-33'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-21',
        <g id="FF-21" transform="matrix(0.12,0,0,0.12,0,198.08)">
          <path
            d="M3826,2752L3818,2752L3818,2722L3822,2722L3822,2676L3828,2676L3828,2574L3729,2573L3729,2613L3609,2613L3609,2573L3568,2573L3568,2793L3826,2793L3826,2752"
            style={{
              fill: getUnitFillColor('FF-21'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-21') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-21') ? 9 : 7,
              ...getHighlightStyles('FF-21'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-66A',
        <g id="FF-66A" transform="matrix(0.12,0,0,0.12,0,150.68)">
          <path
            d="M6823,2858L7008,3042L7095,3042L7095,3025L7345,2806L7257,2719L6879,2751L6804,2826L6829,2852L6823,2858"
            style={{
              fill: getUnitFillColor('FF-66A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-66A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-66A') ? 9 : 7,
              ...getHighlightStyles('FF-66A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-88',
        <g id="FFST-88" transform="matrix(0.12,0,0,0.12,0,495.56)">
          <path
            d="M2022,1500L2242,1500L2242,1415L2198,1415L2198,1387L2022,1387L2022,1500"
            style={{
              fill: getUnitFillColor('FFST-88'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-88') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-88') ? 9 : 7,
              ...getHighlightStyles('FFST-88'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-87',
        <g id="FFST-87" transform="matrix(0.12,0,0,0.12,0,495.56)">
          <path
            d="M2655,1415L2699,1415L2699,1500L2525,1500L2525,1487L2512,1487L2512,1500L2242,1500L2242,1387L2655,1387L2655,1415"
            style={{
              fill: getUnitFillColor('FFST-87'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-87') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-87') ? 9 : 7,
              ...getHighlightStyles('FFST-87'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-04',
        <g id="FFST-04" transform="matrix(0.12,0,0,0.12,0,491.96)">
          <path
            d="M3157,1500L3409,1500L3409,1417L3201,1417L3201,1445L3157,1445L3157,1500"
            style={{
              fill: getUnitFillColor('FFST-04'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-04') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-04') ? 9 : 7,
              ...getHighlightStyles('FFST-04'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-06',
        <g id="FFST-06" transform="matrix(0.12,0,0,0.12,0,520.64)">
          <path
            d="M4342,1273L4298,1273L4298,1245L3987,1245L3987,1433L4342,1433L4342,1273"
            style={{
              fill: getUnitFillColor('FFST-06'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-06') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-06') ? 9 : 7,
              ...getHighlightStyles('FFST-06'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-07',
        <g id="FFST-07" transform="matrix(0.12,0,0,0.12,0,511.28)">
          <path
            d="M4685,1323L4342,1323L4342,1433L4730,1433L4730,1351L4685,1351L4685,1323"
            style={{
              fill: getUnitFillColor('FFST-07'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-07') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-07') ? 9 : 7,
              ...getHighlightStyles('FFST-07'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-07',
        <g id="FFT-07" transform="matrix(0.12,0,0,0.12,0,-70.36)">
          <path
            d="M2891,3869L2926,3905L3017,3814L3051,3814L3051,3698L2981,3698L2981,3779L2891,3869"
            style={{
              fill: getUnitFillColor('FFT-07'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-07') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-07') ? 9 : 7,
              ...getHighlightStyles('FFT-07'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-80A',
        <g id="FF-80A" transform="matrix(0.12,0,0,0.12,0,414.92)">
          <path
            d="M5117,2059L5297,2059L5297,2038L5375,2038L5375,1991L5372,1991L5372,1713L5379,1713L5379,1600L5388,1563L5127,1500L5117,1542L5117,2059"
            style={{
              fill: getUnitFillColor('FF-80A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-80A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-80A') ? 9 : 7,
              ...getHighlightStyles('FF-80A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-36',
        <g id="FF-36" transform="matrix(0.12,0,0,0.12,0,-375.04)">
          <path
            d="M5714,5291L5714,5462L6107,5462L6129,5484L6143,5470L6143,4749L6053,4658L5983,4658L5983,4681L5911,4681L5911,4694L5892,4694L5892,4774L5915,4774L5915,4802L5892,4802L5892,5129L5632,5129L5632,5291L5714,5291"
            style={{
              fill: getUnitFillColor('FF-36'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-36') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-36') ? 9 : 7,
              ...getHighlightStyles('FF-36'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-01A',
        <g id="FFT-01A" transform="matrix(0.12,0,0,0.12,0,263)">
          <path
            d="M1380,2561L1547,2561L1423,2264L1380,2307L1380,2561"
            style={{
              fill: getUnitFillColor('FFT-01A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-01A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-01A') ? 9 : 7,
              ...getHighlightStyles('FFT-01A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFR-02C',
        <g id="FFR-02C" transform="matrix(0,-0.12,-0.12,0,1041,812.24)">
          <path
            d="M4130,4347L4297,4347L4297,4576L4130,4576L4130,4347"
            style={{
              fill: getUnitFillColor('FFR-02C'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFR-02C') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFR-02C') ? 9 : 7,
              ...getHighlightStyles('FFR-02C'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFR-02B',
        <g id="FFR-02B" transform="matrix(0,-0.12,-0.12,0,1010.04,781.28)">
          <path
            d="M3872,4347L4039,4347L4039,4576L3872,4576L3872,4347"
            style={{
              fill: getUnitFillColor('FFR-02B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFR-02B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFR-02B') ? 9 : 7,
              ...getHighlightStyles('FFR-02B'),
            }}
          />
        </g>
      )}
      <g transform="matrix(-0.0653621,0.100637,0.100637,0.0653621,605.015,-124.155)">
        <g id="FFT-62_Unit1">
          <path
            d="M4759.93,2532.51L4875.59,2532.51L4597.79,2820.7L4574.99,2723.62L4759.93,2532.51"
            style={{
              fill: 'white',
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
        'FF-60A',
        <g id="FF-60A" transform="matrix(0.12,0,0,0.12,0,237.8)">
          <path
            d="M5354,2583L5547,2629L5547,2587L5558,2587L5558,2559L5557,2559L5557,2514L5558,2514L5558,2406L5456,2406L5354,2583"
            style={{
              fill: getUnitFillColor('FF-60A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-60A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-60A') ? 9 : 7,
              ...getHighlightStyles('FF-60A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-80',
        <g id="FF-80" transform="matrix(0.12,0,0,0.12,0,431)">
          <path
            d="M5388,1429L5627,1486L5624,1497L5640,1501L5635,1525L5635,1844L5634,1844L5634,1996L5582,1996L5582,1964L5480,1964L5480,1975L5407,1975L5407,1996L5375,1996L5375,1857L5372,1857L5372,1579L5379,1579L5379,1466L5388,1429"
            style={{
              fill: getUnitFillColor('FF-80'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-80') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-80') ? 9 : 7,
              ...getHighlightStyles('FF-80'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-08',
        <g id="FFST-08" transform="matrix(0.12,0,0,0.12,0,511.28)">
          <path
            d="M4730,1351L4730,1433L5117,1433L5117,1334L5078,1334L5078,1323L4774,1323L4774,1351L4730,1351"
            style={{
              fill: getUnitFillColor('FFST-08'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-08') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-08') ? 9 : 7,
              ...getHighlightStyles('FFST-08'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-09',
        <g id="FFST-09" transform="matrix(0.12,0,0,0.12,0,511.28)">
          <path
            d="M5161,1351L5117,1351L5117,1433L5300,1433L5300,1323L5161,1323L5161,1351"
            style={{
              fill: getUnitFillColor('FFST-09'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-09') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-09') ? 9 : 7,
              ...getHighlightStyles('FFST-09'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-10',
        <g id="FFST-10" transform="matrix(0.12,0,0,0.12,0,511.76)">
          <path
            d="M5524,1429L5524,1401L5480,1401L5480,1323L5582,1323L5582,1340L5634,1340L5634,1429L5524,1429"
            style={{
              fill: getUnitFillColor('FFST-10'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-10') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-10') ? 9 : 7,
              ...getHighlightStyles('FFST-10'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-17',
        <g id="FFST-17" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M4556,1015L4417,1015L4417,1245L4601,1245L4601,1042L4556,1042L4556,1015"
            style={{
              fill: getUnitFillColor('FFST-17'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-17') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-17') ? 9 : 7,
              ...getHighlightStyles('FFST-17'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-16',
        <g id="FFST-16" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M4743,1042L4743,1015L4601,1015L4601,1245L4787,1245L4787,1042L4743,1042"
            style={{
              fill: getUnitFillColor('FFST-16'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-16') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-16') ? 9 : 7,
              ...getHighlightStyles('FFST-16'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-15',
        <g id="FFST-15" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M4930,1042L4930,1015L4787,1015L4787,1245L4974,1245L4974,1042L4930,1042"
            style={{
              fill: getUnitFillColor('FFST-15'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-15') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-15') ? 9 : 7,
              ...getHighlightStyles('FFST-15'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-14',
        <g id="FFST-14" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M4974,1245L5078,1245L5078,1234L5117,1234L5117,1042L5073,1042L5073,1015L4974,1015L4974,1245"
            style={{
              fill: getUnitFillColor('FFST-14'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-14') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-14') ? 9 : 7,
              ...getHighlightStyles('FFST-14'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-13',
        <g id="FFST-13" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M5331,1042L5331,1015L5117,1015L5115,1245L5375,1245L5375,1042L5331,1042"
            style={{
              fill: getUnitFillColor('FFST-13'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-13') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-13') ? 9 : 7,
              ...getHighlightStyles('FFST-13'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-12',
        <g id="FFST-12" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M5521,1042L5521,1015L5375,1015L5375,1245L5565,1245L5565,1042L5521,1042"
            style={{
              fill: getUnitFillColor('FFST-12'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-12') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-12') ? 9 : 7,
              ...getHighlightStyles('FFST-12'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-11',
        <g id="FFST-11" transform="matrix(0.12,0,0,0.12,0,551.12)">
          <path
            d="M5565,1206L5565,1245L5872,1245L5872,1233L5884,1233L5884,1179L5610,1179L5610,1206L5565,1206"
            style={{
              fill: getUnitFillColor('FFST-11'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-11') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-11') ? 9 : 7,
              ...getHighlightStyles('FFST-11'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-20',
        <g id="FFST-20" transform="matrix(0.12,0,0,0.12,0,486.68)">
          <path
            d="M994,1546L1047,1546L1047,1387L928,1387L928,1574L994,1574L994,1546"
            style={{
              fill: getUnitFillColor('FFST-20'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-20') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-20') ? 9 : 7,
              ...getHighlightStyles('FFST-20'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-21',
        <g id="FFST-21" transform="matrix(0.12,0,0,0.12,0,486.68)">
          <path
            d="M883,1546L928,1546L928,1387L810,1387L810,1574L883,1574L883,1546"
            style={{
              fill: getUnitFillColor('FFST-21'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-21') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-21') ? 9 : 7,
              ...getHighlightStyles('FFST-21'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-22',
        <g id="FFST-22" transform="matrix(0.12,0,0,0.12,0,446.6)">
          <path
            d="M837,1574L837,1619L810,1619L810,1721L986,1721L986,1574L837,1574"
            style={{
              fill: getUnitFillColor('FFST-22'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-22') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-22') ? 9 : 7,
              ...getHighlightStyles('FFST-22'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-23',
        <g id="FFST-23" transform="matrix(0.12,0,0,0.12,0,414.68)">
          <path
            d="M561,1721L561,1766L533,1766L533,1840L986,1840L986,1721L558,1721"
            style={{
              fill: getUnitFillColor('FFST-23'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-23') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-23') ? 9 : 7,
              ...getHighlightStyles('FFST-23'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-24',
        <g id="FFST-24" transform="matrix(0.12,0,0,0.12,0,381.08)">
          <path
            d="M561,1840L561,1885L533,1885L533,2001L986,2001L986,1840L558,1840"
            style={{
              fill: getUnitFillColor('FFST-24'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-24') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-24') ? 9 : 7,
              ...getHighlightStyles('FFST-24'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-01',
        <g id="FF-01" transform="matrix(0.12,0,0,0.12,0,97.4)">
          <path
            d="M1432,2681L1238,2673L843,2657L464,3036L464,3330L519,3330L519,3304L611,3304L611,3329L736,3329L736,3341L758,3341L758,3408L748,3408L747,3446L736,3446L736,3548L1244,3548L1244,3518L1292,3518L1292,3532L1309,3532L1763,3444L1760,3430L1760,3324L1738,3324L1738,3302L1760,3302L1760,3065L1443,3065L1443,3036L1508,3036L1508,2687L1432,2683L1432,2681"
            style={{
              fill: getUnitFillColor('FF-01'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-01') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-01') ? 9 : 7,
              ...getHighlightStyles('FF-01'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-34A',
        <g id="FF-34A" transform="matrix(0.12,0,0,0.12,0,-328.84)">
          <path
            d="M4859,5077L5125,5077L5125,5033L5138,5033L5138,5077L5217,5077L5217,4680L4859,4680L4859,4822L4877,4822L4877,4840L4859,4840L4859,5077"
            style={{
              fill: getUnitFillColor('FF-34A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-34A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-34A') ? 9 : 7,
              ...getHighlightStyles('FF-34A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-19',
        <g id="FFST-19" transform="matrix(0.12,0,0,0.12,0,486.68)">
          <path
            d="M1350,1414L1350,1387L1047,1387L1047,1574L1350,1574L1350,1453L1316,1453L1316,1414L1350,1414"
            style={{
              fill: getUnitFillColor('FFST-19'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-19') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-19') ? 9 : 7,
              ...getHighlightStyles('FFST-19'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-86',
        <g id="FFST-86" transform="matrix(0.12,0,0,0.12,0,495.56)">
          <path
            d="M3157,1415L3157,1387L2744,1387L2744,1415L2699,1415L2699,1500L2961,1500L2961,1476L3118,1476L3118,1465L3157,1465L3157,1415"
            style={{
              fill: getUnitFillColor('FFST-86'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-86') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-86') ? 9 : 7,
              ...getHighlightStyles('FFST-86'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-42',
        <g id="FF-42" transform="matrix(0.12,0,0,0.12,0,-138.16)">
          <path
            d="M7157,4184L7159,4189L7399,4306L7401,4309L7608,4102L7554,4048L7626,3977L7483,3859L7423,3917L7157,4184"
            style={{
              fill: getUnitFillColor('FF-42'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-42') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-42') ? 9 : 7,
              ...getHighlightStyles('FF-42'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-27',
        <g id="FFST-27" transform="matrix(0.12,0,0,0.12,0,542.24)">
          <path
            d="M8661,1256L8629,1287L8647,1305L8558,1394L8389,1225L8390,1223L8509,1104L8661,1256"
            style={{
              fill: getUnitFillColor('FFST-27'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-27') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-27') ? 9 : 7,
              ...getHighlightStyles('FFST-27'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-29',
        <g id="FFST-29" transform="matrix(0.12,0,0,0.12,0,-268.12)">
          <path
            d="M6977,4670L7009,4702L7120,4590L7062,4549L6912,4641L6958,4690L6977,4670"
            style={{
              fill: getUnitFillColor('FFST-29'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-29') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-29') ? 9 : 7,
              ...getHighlightStyles('FFST-29'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-50',
        <g id="FF-50" transform="matrix(0.12,0,0,0.12,0,-86.56)">
          <path
            d="M6640,3640L6635,3639L6768,3986L6768,3988L6770,3989L6869,4051L6871,4052L6872,4054L6900,4099L6929,4081L6963,4075L7067,3971L7052,3963L7060,3954L6996,3920L6881,3669L6640,3640"
            style={{
              fill: getUnitFillColor('FF-50'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-50') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-50') ? 9 : 7,
              ...getHighlightStyles('FF-50'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-58',
        <g id="FF-58" transform="matrix(0.12,0,0,0.12,0,233.6)">
          <path
            d="M5961,2338L5961,2401L5892,2401L5892,2710L5883,2744L6136,2805L6143,2775L6143,2265L5989,2265L5989,2338L5961,2338"
            style={{
              fill: getUnitFillColor('FF-58'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-58') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-58') ? 9 : 7,
              ...getHighlightStyles('FF-58'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-88',
        <g id="FF-88" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M2277,2139L2295,2139L2295,2127L2334,2127L2334,2113L2406,2113L2406,2139L2535,2139L2535,1574L2277,1574L2277,2139"
            style={{
              fill: getUnitFillColor('FF-88'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-88') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-88') ? 9 : 7,
              ...getHighlightStyles('FF-88'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-14',
        <g id="FF-14" transform="matrix(0.12,0,0,0.12,0,9.56)">
          <path
            d="M3895,3558L4518,3558L4518,3379L3893,3379L3893,3400L3907,3400L3907,3439L3901,3439L3901,3484L3895,3484L3895,3558"
            style={{
              fill: getUnitFillColor('FF-14'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-14') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-14') ? 9 : 7,
              ...getHighlightStyles('FF-14'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-17',
        <g id="FF-17" transform="matrix(0.12,0,0,0.12,0,60.8)">
          <path
            d="M4273,3379L4273,3131L4507,3131L4507,3147L4518,3147L4518,3379L4273,3379"
            style={{
              fill: getUnitFillColor('FF-17'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-17') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-17') ? 9 : 7,
              ...getHighlightStyles('FF-17'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-37',
        <g id="FF-37" transform="matrix(0.12,0,0,0.12,0,-299.68)">
          <path
            d="M6577,4542L6484,4456L6223,4717L6223,4872L6184,4911L6331,5058L6712,4677L6694,4572L6675,4552L6618,4610L6561,4558L6577,4542"
            style={{
              fill: getUnitFillColor('FF-37'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-37') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-37') ? 9 : 7,
              ...getHighlightStyles('FF-37'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-32',
        <g id="FFST-32" transform="matrix(0.12,0,0,0.12,0,-395.2)">
          <path
            d="M6223,5246L6280,5246L6279,5245L6359,5165L6327,5134L6347,5114L6297,5064L6223,5064L6223,5246"
            style={{
              fill: getUnitFillColor('FFST-32'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-32') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-32') ? 9 : 7,
              ...getHighlightStyles('FFST-32'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-31',
        <g id="FFST-31" transform="matrix(0.12,0,0,0.12,0,-372.76)">
          <path
            d="M6385,5164L6464,5085L6421,5041L6441,5022L6378,4959L6279,5058L6385,5164"
            style={{
              fill: getUnitFillColor('FFST-31'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-31') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-31') ? 9 : 7,
              ...getHighlightStyles('FFST-31'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-30',
        <g id="FFST-30" transform="matrix(0.12,0,0,0.12,0,-341.32)">
          <path
            d="M6223,5064L6385,4902L6280,4797L6250,4797L6250,4842L6223,4842L6223,5064"
            style={{
              fill: getUnitFillColor('FFST-30'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-30') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-30') ? 9 : 7,
              ...getHighlightStyles('FFST-30'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-01D',
        <g id="FF-01D" transform="matrix(0.12,0,0,0.12,0,396.44)">
          <path
            d="M1947,1618L1947,1604L1950,1604L1950,1574L1502,1574L1502,2139L1680,2139L1680,2116L1841,2116L1841,2139L1947,2139L1947,1657L1936,1657L1936,1618L1947,1618"
            style={{
              fill: getUnitFillColor('FF-01D'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-01D') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-01D') ? 9 : 7,
              ...getHighlightStyles('FF-01D'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-05',
        <g id="FFST-05" transform="matrix(0.12,0,0,0.12,0,512.6)">
          <path
            d="M3523,1273L3523,1245L3484,1245L3484,1500L3568,1500L3568,1273L3523,1273"
            style={{
              fill: getUnitFillColor('FFST-05'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-05') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-05') ? 9 : 7,
              ...getHighlightStyles('FFST-05'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-03',
        <g id="FF-03" transform="matrix(0.12,0,0,0.12,0,88.16)">
          <path
            d="M2030,2878L2030,2866L1942,2778L1752,2771L1752,2773L1508,2764L1508,3113L1654,3113L1654,3142L1760,3142L1760,3379L1783,3379L1783,3401L1760,3401L1760,3507L1761,3510L1777,3507L1779,3518L2101,3455L2066,3165L2053,3166L2036,3166L2036,3137L2062,3137L2030,2878"
            style={{
              fill: getUnitFillColor('FF-03'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-03') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-03') ? 9 : 7,
              ...getHighlightStyles('FF-03'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-75',
        <g id="FF-75" transform="matrix(0.12,0,0,0.12,0,487.28)">
          <path
            d="M6924,1624L7174,1624L7183,1625L7183,1387L7167,1350L7108,1373L6932,1331L6924,1363L6924,1624"
            style={{
              fill: getUnitFillColor('FF-75'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-75') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-75') ? 9 : 7,
              ...getHighlightStyles('FF-75'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-76',
        <g id="FF-76" transform="matrix(0.12,0,0,0.12,0,478.76)">
          <path
            d="M6705,1546L6705,1568L6722,1568L6722,1459L6689,1459L6689,1546L6705,1546"
            style={{
              fill: getUnitFillColor('FF-76'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-76') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-76') ? 9 : 7,
              ...getHighlightStyles('FF-76'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFR-02',
        <g id="FFR-02" transform="matrix(0.12,0,0,0.12,0,-228.88)">
          <path
            d="M4357,4378L4357,4546L4819,4546L4614,4378L4357,4378"
            style={{
              fill: getUnitFillColor('FFR-02'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFR-02') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFR-02') ? 9 : 7,
              ...getHighlightStyles('FFR-02'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFR-02A',
        <g id="FFR-02A" transform="matrix(0.12,0,0,0.12,0,-228.76)">
          <path
            d="M3359,4545L3814,4545L3814,4378L3554,4378L3359,4545"
            style={{
              fill: getUnitFillColor('FFR-02A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFR-02A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFR-02A') ? 9 : 7,
              ...getHighlightStyles('FFR-02A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-89',
        <g id="FFST-89" transform="matrix(0.12,0,0,0.12,0,495.08)">
          <path
            d="M1416,1504L1454,1504L1454,1480L1488,1480L1488,1504L1649,1504L1649,1492L1688,1493L1688,1504L1931,1504L1931,1390L1494,1387L1494,1415L1455,1415L1455,1387L1416,1387L1416,1504"
            style={{
              fill: getUnitFillColor('FFST-89'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-89') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-89') ? 9 : 7,
              ...getHighlightStyles('FFST-89'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-69',
        <g id="FF-69" transform="matrix(0.12,0,0,0.12,0,292.88)">
          <path
            d="M8371,2160L8395,2171L8632,2408L8726,2315L9077,2666L9090,2680L9091,2680L9044,2727L9096,2780L9227,2911L9537,2601L8607,1665L8557,1778L8558,1778L8542,1813L8529,1808L8371,2161"
            style={{
              fill: getUnitFillColor('FF-69'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-69') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-69') ? 9 : 7,
              ...getHighlightStyles('FF-69'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-33',
        <g id="FFST-33" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M6074,1219L6156,1219L6156,1015L5960,1015L5960,1245L6073,1245L6073,1219"
            style={{
              fill: getUnitFillColor('FFST-33'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-33') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-33') ? 9 : 7,
              ...getHighlightStyles('FFST-33'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-34',
        <g id="FFST-34" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M6156,1234L6195,1234L6195,1245L6235,1245L6236,1217L6281,1217L6281,1015L6156,1015L6156,1234L6192,1234"
            style={{
              fill: getUnitFillColor('FFST-34'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-34') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-34') ? 9 : 7,
              ...getHighlightStyles('FFST-34'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-35',
        <g id="FFST-35" transform="matrix(0.12,0,0,0.12,0,570.8)">
          <path
            d="M6281,1245L6354,1245L6355,1217L6408,1217L6408,1015L6281,1015L6281,1245L6311,1245"
            style={{
              fill: getUnitFillColor('FFST-35'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-35') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-35') ? 9 : 7,
              ...getHighlightStyles('FFST-35'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-25A',
        <g id="FF-25A" transform="matrix(0.12,0,0,0.12,0,-132.64)">
          <path
            d="M1040,3977L1246,3977L1246,3960L1262,3960L1262,3940L1246,3940L1246,3893L1273,3893L1273,3870L1346,3870L1346,3843L1494,3843L1494,4023L1567,4023L1798,4094L1787,4131L1801,4136L1757,4279L1103,4279L905,4034L977,3845L986,3845L986,3959L1040,3959L1040,3977"
            style={{
              fill: getUnitFillColor('FF-25A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-25A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-25A') ? 9 : 7,
              ...getHighlightStyles('FF-25A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-11',
        <g id="FF-11" transform="matrix(0.12,0,0,0.12,0,40.16)">
          <path
            d="M3318,3290L3318,3283L3299,3264L3439,3124L3568,3124L3568,3558L3145,3558L3075,3488L3288,3275L3288,3308L3329,3308L3329,3290L3318,3290"
            style={{
              fill: getUnitFillColor('FF-11'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-11') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-11') ? 9 : 7,
              ...getHighlightStyles('FF-11'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-27',
        <g id="FF-27" transform="matrix(0.12,0,0,0.12,0,-395.8)">
          <path
            d="M3568,5635L3568,5401L3582,5401L3582,5385L3568,5385L3568,5099L3379,5099L3379,4719L3390,4719L3390,4680L3547,4680L3547,4701L3637,4701L3637,4681L3826,4680L3826,5635L3568,5635"
            style={{
              fill: getUnitFillColor('FF-27'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-27') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-27') ? 9 : 7,
              ...getHighlightStyles('FF-27'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-54',
        <g id="FF-54" transform="matrix(0.12,0,0,0.12,0,81.68)">
          <path
            d="M5961,3345L5961,3350L6213,3096L6100,2986L5961,3126L5893,3126L5892,3345L5961,3345"
            style={{
              fill: getUnitFillColor('FF-54'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-54') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-54') ? 9 : 7,
              ...getHighlightStyles('FF-54'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-55B',
        <g id="FF-55B" transform="matrix(0.12,0,0,0.12,0,152.72)">
          <path
            d="M5989,2939L6436,2939L6436,2805L6144,2805L6089,2861L5989,2861L5989,2939"
            style={{
              fill: getUnitFillColor('FF-55B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-55B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-55B') ? 9 : 7,
              ...getHighlightStyles('FF-55B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-55A',
        <g id="FF-55A" transform="matrix(0.12,0,0,0.12,0,114.2)">
          <path
            d="M6144,3126L6436,3126L6436,3041L6330,2939L6144,3126"
            style={{
              fill: getUnitFillColor('FF-55A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-55A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-55A') ? 9 : 7,
              ...getHighlightStyles('FF-55A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-71',
        <g id="FF-71" transform="matrix(0.12,0,0,0.12,0,450.32)">
          <path
            d="M7900,1734L7900,1989L7957,1989L7957,1978L8004,1978L8004,1989L8107,1989L8107,1976L8126,1976L8126,1989L8190,1989L8190,1962L8257,1962L8257,1989L8390,1989L8633,1745L8402,1515L8393,1524L8360,1491L8303,1549L8241,1488L8290,1438L8262,1410L8269,1403L8171,1304L8173,1302L8146,1275L7880,1378L7900,1430L7900,1734"
            style={{
              fill: getUnitFillColor('FF-71'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-71') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-71') ? 9 : 7,
              ...getHighlightStyles('FF-71'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-18',
        <g id="FFT-18" transform="matrix(0.12,0,0,0.12,0,276.44)">
          <path
            d="M3912,2287L3912,2426L4274,2426L4363,2287L3912,2287L3912,2302"
            style={{
              fill: getUnitFillColor('FFT-18'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-18') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-18') ? 9 : 7,
              ...getHighlightStyles('FFT-18'),
            }}
          />
        </g>
      )}
      <g transform="matrix(0.12,0,0,0.12,0,510.56)">
        <g id="FF-76_Unit1">
          <path
            d="M6408,1054L6416,1056L6426,1015L6932,1137L6924,1170L6924,1431L7183,1431L7183,1747L7072,1747L7072,1725L6999,1725L6999,1730L6966,1730L6966,1747L6408,1747L6408,1201L6426,1201L6426,1172L6408,1172L6408,1054"
            style={{
              fill: 'white',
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
        'FF-48',
        <g id="FF-48" transform="matrix(0.12,0,0,0.12,0,0.2)">
          <path
            d="M6959,3470L7053,3509L7209,3753L7229,3775L7318,3685L7235,3326L7075,3240L6963,3352L6929,3358L6900,3376L6959,3470"
            style={{
              fill: getUnitFillColor('FF-48'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-48') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-48') ? 9 : 7,
              ...getHighlightStyles('FF-48'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-64B',
        <g id="FF-64B" transform="matrix(0.12,0,0,0.12,0,9.44)">
          <path
            d="M5184,3558L5558,3558L5558,3501L5555,3501L5555,3455L5558,3455L5558,3435L5547,3435L5547,3381L5184,3380L5184,3558"
            style={{
              fill: getUnitFillColor('FF-64B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-64B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-64B') ? 9 : 7,
              ...getHighlightStyles('FF-64B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-63',
        <g id="FF-63" transform="matrix(0.12,0,0,0.12,0,51.8)">
          <path
            d="M4942,3519L4956,3519L4956,3558L5162,3558L5162,3502L5185,3502L5185,3427L5163,3427L5163,3205L5184,3205L5184,3028L4942,3027L4942,3519"
            style={{
              fill: getUnitFillColor('FF-63'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-63') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-63') ? 9 : 7,
              ...getHighlightStyles('FF-63'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-41',
        <g id="FF-41" transform="matrix(0.12,0,0,0.12,0,-170.44)">
          <path
            d="M7027,4213L7038,4215L7157,4453L7423,4186L7370,4134L7386,4119L7248,3984L7028,4213"
            style={{
              fill: getUnitFillColor('FF-41'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-41') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-41') ? 9 : 7,
              ...getHighlightStyles('FF-41'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-40',
        <g id="FF-40" transform="matrix(0.12,0,0,0.12,0,-214)">
          <path
            d="M6818,4554L6820,4533L7130,4224L7199,4294L7184,4309L7235,4361L7031,4573L7027,4576L6818,4554"
            style={{
              fill: getUnitFillColor('FF-40'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-40') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-40') ? 9 : 7,
              ...getHighlightStyles('FF-40'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-73',
        <g id="FF-73" transform="matrix(0.12,0,0,0.12,0,516.8)">
          <path
            d="M7398,1015L7403,1029L7440,1015L7441,1017L7441,1673L7369,1673L7369,1695L7183,1695L7182,1143L7168,1104L7398,1015"
            style={{
              fill: getUnitFillColor('FF-73'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-73') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-73') ? 9 : 7,
              ...getHighlightStyles('FF-73'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-72',
        <g id="FF-72" transform="matrix(0.12,0,0,0.12,0,493.88)">
          <path
            d="M7441,1864L7441,1886L7477,1886L7477,1864L7549,1864L7549,1886L7817,1886L7817,1847L7828,1847L7828,1626L7900,1626L7900,1067L7880,1015L7611,1119L7606,1106L7460,1163L7472,1193L7440,1206L7441,1208L7441,1864"
            style={{
              fill: getUnitFillColor('FF-72'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-72') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-72') ? 9 : 7,
              ...getHighlightStyles('FF-72'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-28',
        <g id="FF-28" transform="matrix(0.12,0,0,0.12,0,-395.68)">
          <path
            d="M3912,4680L3912,4700L3826,4700L3826,5634L4079,5634L4079,5318L4051,5318L4051,5304L4079,5304L4079,5118L4072,5118L4072,5046L4084,5046L4084,4858L4083,4858L4083,4841L4273,4841L4273,4778L3912,4680"
            style={{
              fill: getUnitFillColor('FF-28'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-28') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-28') ? 9 : 7,
              ...getHighlightStyles('FF-28'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-29',
        <g id="FF-29" transform="matrix(0.12,0,0,0.12,0,-351.76)">
          <path
            d="M4079,5268L4079,4752L4072,4752L4072,4680L4342,4680L4342,5258L4295,5258L4295,5268L4079,5268"
            style={{
              fill: getUnitFillColor('FF-29'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-29') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-29') ? 9 : 7,
              ...getHighlightStyles('FF-29'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-77',
        <g id="FF-77" transform="matrix(0.12,0,0,0.12,0,465.56)">
          <path
            d="M6408,1440L6411,1429L6400,1427L6406,1400L6385,1394L6388,1381L6146,1323L6141,1345L6141,1367L6143,1367L6143,1793L6231,1793L6231,1814L6408,1814L6408,1576L6400,1576L6400,1547L6408,1547L6408,1440"
            style={{
              fill: getUnitFillColor('FF-77'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-77') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-77') ? 9 : 7,
              ...getHighlightStyles('FF-77'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-43',
        <g id="FF-43" transform="matrix(0.12,0,0,0.12,0,-72.88)">
          <path
            d="M7401,3765L7403,3769L7482,4066L7507,4041L7499,4033L7680,3854L7637,3811L7738,3710L7724,3674L7608,3558L7401,3765"
            style={{
              fill: getUnitFillColor('FF-43'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-43') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-43') ? 9 : 7,
              ...getHighlightStyles('FF-43'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-66A-1',
        <g id="FFT-66A-1" transform="matrix(0.12,0,0,0.12,0,160.76)">
          <path
            d="M7095,2955L7171,2955L7345,2803L7345,2722L7095,2941L7095,2955"
            style={{
              fill: getUnitFillColor('FFT-66A-1'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-66A-1') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-66A-1') ? 9 : 7,
              ...getHighlightStyles('FFT-66A-1'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFT-66A-2',
        <g id="FFT-66A-2" transform="matrix(0.12,0,0,0.12,0,118.4)">
          <path
            d="M7257,2988L7205,2937L6854,2966L6766,3054L6806,3093L6879,3020L7257,2988"
            style={{
              fill: getUnitFillColor('FFT-66A-2'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFT-66A-2') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFT-66A-2') ? 9 : 7,
              ...getHighlightStyles('FFT-66A-2'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-70',
        <g id="FF-70" transform="matrix(0.12,0,0,0.12,0,368.36)">
          <path
            d="M8804,2337L8880,2262L8872,2254L8899,2227L8882,2209L8893,2197L8918,2222L8975,2165L8940,2130L9009,2062L9031,2083L9077,2037L8726,1686L8632,1779L8395,1542L8371,1531L8206,1901L8234,1928L8235,1926L8558,2248L8575,2230L8623,2278L8605,2295L8726,2416L8761,2381L8730,2350L8774,2307L8804,2337"
            style={{
              fill: getUnitFillColor('FF-70'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-70') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-70') ? 9 : 7,
              ...getHighlightStyles('FF-70'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-35',
        <g id="FF-35" transform="matrix(0.12,0,0,0.12,0,-446.44)">
          <path
            d="M5633,5432L5633,5255L5865,5255L5865,5157L5893,5157L5893,5077L4827,5189L4829,5538L4859,5538L4859,5660L5217,5660L5217,5432L5535,5432L5535,5454L5568,5454L5568,5432L5633,5432"
            style={{
              fill: getUnitFillColor('FF-35'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-35') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-35') ? 9 : 7,
              ...getHighlightStyles('FF-35'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFST-28',
        <g id="FFST-28" transform="matrix(0.12,0,0,0.12,0,512.84)">
          <path
            d="M8509,1349L8678,1518L8692,1504L8675,1487L8706,1455L8724,1473L8802,1395L8763,1355L8750,1368L8721,1339L8734,1326L8633,1225L8509,1349"
            style={{
              fill: getUnitFillColor('FFST-28'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFST-28') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFST-28') ? 9 : 7,
              ...getHighlightStyles('FFST-28'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-53A',
        <g id="FF-53A" transform="matrix(0.12,0,0,0.12,0,33.2)">
          <path
            d="M5893,3502L5910,3502L5910,3530L5961,3530L6100,3390L5915,3210L5796,3329L5796,3449L5893,3449L5893,3502"
            style={{
              fill: getUnitFillColor('FF-53A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-53A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-53A') ? 9 : 7,
              ...getHighlightStyles('FF-53A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-53B',
        <g id="FF-53B" transform="matrix(0.12,0,0,0.12,0,36.2)">
          <path
            d="M5633,3557L5796,3557L5796,3304L5915,3185L5887,3158L5647,3158L5647,3187L5633,3187L5633,3232L5637,3232L5637,3278L5633,3278L5633,3557"
            style={{
              fill: getUnitFillColor('FF-53B'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-53B') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-53B') ? 9 : 7,
              ...getHighlightStyles('FF-53B'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-78',
        <g id="FF-78" transform="matrix(0.12,0,0,0.12,0,458.48)">
          <path
            d="M5633,1873L5647,1873L5647,1852L5709,1852L5709,1873L6074,1873L6074,1852L6143,1852L6143,1426L6141,1426L6141,1404L6146,1382L5901,1323L5891,1356L5892,1708L5634,1708L5634,1873"
            style={{
              fill: getUnitFillColor('FF-78'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-78') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-78') ? 9 : 7,
              ...getHighlightStyles('FF-78'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-55',
        <g id="FF-55" transform="matrix(0.12,0,0,0.12,0,108.08)">
          <path
            d="M6330,2990L6246,2908L6228,2925L6213,2910L6222,2901L6206,2884L5961,3130L5961,3171L5989,3171L5989,3232L6089,3232L6330,2990"
            style={{
              fill: getUnitFillColor('FF-55'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-55') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-55') ? 9 : 7,
              ...getHighlightStyles('FF-55'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FFR-01',
        <g id="FFR-01" transform="matrix(0.0273056,-0.116852,-0.116852,-0.0273056,1042.21,1095.39)">
          <path
            d="M5588.14,4144.39L5886.97,4144.39L5743.39,4758.83L5588.56,4722.65L5588.14,4144.39"
            style={{
              fill: getUnitFillColor('FFR-01'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFR-01') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFR-01') ? 9 : 7,
              ...getHighlightStyles('FFR-01'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-38',
        <g id="FF-38" transform="matrix(0.12,0,0,0.12,0,-249.4)">
          <path
            d="M6359,4667L6509,4817L6701,4837L6702,4827L6717,4812L6730,4824L6890,4664L6867,4641L6888,4619L6912,4643L6942,4612L6873,4543L6833,4583L6731,4481L6783,4429L6738,4410L6712,4258L6341,4630L6368,4657L6359,4667"
            style={{
              fill: getUnitFillColor('FF-38'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-38') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-38') ? 9 : 7,
              ...getHighlightStyles('FF-38'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-60',
        <g id="FF-60" transform="matrix(0.12,0,0,0.12,0,213.08)">
          <path
            d="M5558,2452L5396,2452L5191,2657L5293,2774L5354,2789L5456,2612L5558,2612L5558,2452"
            style={{
              fill: getUnitFillColor('FF-60'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-60') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-60') ? 9 : 7,
              ...getHighlightStyles('FF-60'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-62A',
        <g id="FF-62A" transform="matrix(0,-0.12,-0.12,0,973.32,1106.72)">
          <path
            d="M5084,2736L5233,2736L5233,3169L5084,3169L5084,2736"
            style={{
              fill: getUnitFillColor('FF-62A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-62A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-62A') ? 9 : 7,
              ...getHighlightStyles('FF-62A'),
            }}
          />
        </g>
      )}
      <g transform="matrix(0.12,0,0,0.12,0,167.72)">
        <g id="FFT-62_Unit2">
          <path
            d="M4942,2741L4942,2747L5181,3022L5188,3014L5199,3027L5396,2830L5536,2830L5536,2758L5558,2758L5558,2592L5375,2592L5375,2741L4942,2741"
            style={{
              fill: 'white',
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
        'FFR-01A',
        <g id="FFR-01A" transform="matrix(0.12,0,0,0.12,0,-205.24)">
          <path
            d="M5921,4454L6388,4564L6401,4507L5999,4163L5989,4163L5921,4454"
            style={{
              fill: getUnitFillColor('FFR-01A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FFR-01A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FFR-01A') ? 9 : 7,
              ...getHighlightStyles('FFR-01A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-47A',
        <g id="FF-47A" transform="matrix(0.12,0,0,0.12,0,40.28)">
          <path
            d="M7738,3192L7758,3173L7644,3059L7529,3174L7527,3172L7502,3197L7614,3622L7838,3536L7766,3266L7789,3243L7738,3192"
            style={{
              fill: getUnitFillColor('FF-47A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-47A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-47A') ? 9 : 7,
              ...getHighlightStyles('FF-47A'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-47',
        <g id="FF-47" transform="matrix(0.12,0,0,0.12,0,29.24)">
          <path
            d="M7766,3358L7850,3274L7914,3338L8107,3145L8153,3191L8112,3525L8096,3541L8086,3532L7838,3628L7766,3358"
            style={{
              fill: getUnitFillColor('FF-47'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-47') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-47') ? 9 : 7,
              ...getHighlightStyles('FF-47'),
            }}
          />
        </g>
      )}
      {renderUnitWithTooltip(
        'FF-27A',
        <g id="FF-27A" transform="matrix(0.12,0,0,0.12,0,-345.52)">
          <path
            d="M3379,5175L3396,5175L3396,5216L3568,5216L3568,4680L3379,4680L3379,5175"
            style={{
              fill: getUnitFillColor('FF-27A'),
              fillRule: 'nonzero',
              stroke: isHighlighted('FF-27A') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('FF-27A') ? 9 : 7,
              ...getHighlightStyles('FF-27A'),
            }}
          />
        </g>
      )}
      <g transform="matrix(1,0,0,1,0,0.304489)">
        <g id="_1A_UNIT_LABEL">
          <g transform="matrix(6.98148,0,0,6.98148,297.741,627.56)" />
          <text
            x="279.12px"
            y="627.56px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-88'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL1">
        <g transform="matrix(1,0,0,1,0,0.304489)">
          <text
            x="309.36px"
            y="627.56px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-87'}
          </text>
          <text
            x="341.16px"
            y="627.92px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 86'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,389.921,627.2)" />
          <text
            x="369.36px"
            y="627.2px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 85'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,0.544489)">
          <g transform="matrix(6.98148,0,0,6.98148,423.401,627.32)" />
          <text
            x="402.84px"
            y="627.32px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 84'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-6.26171,-13.0155)">
          <g transform="matrix(6.98148,0,0,6.98148,461.681,640.88)" />
          <text
            x="441.12px"
            y="640.88px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 83'}
          </text>
        </g>
        <g>
          <text
            x="586.32px"
            y="631.04px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 81A'}
          </text>
          <text
            x="616.8px"
            y="631.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 80A'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,669.881,632.6)" />
          <text
            x="649.32px"
            y="632.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 80'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,705.522,642.32)" />
        <text
          x="679.92px"
          y="642.32px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 78A'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,765.761,659.6)" />
        <text
          x="745.2px"
          y="659.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 77'}
        </text>
        <g transform="matrix(1,0,0,1,-0.496734,4.81618)">
          <g transform="matrix(6.98148,0,0,6.98148,930.281,664.64)" />
          <text
            x="909.72px"
            y="664.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 72'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.496734,21.2562)">
          <g transform="matrix(6.98148,0,0,6.98148,991.121,648.2)" />
          <text
            x="970.56px"
            y="648.2px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 71'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,1046.2,603.56)" />
        <text
          x="1025.64px"
          y="603.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 70'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,1090.72,568.64)" />
        <text
          x="1070.16px"
          y="568.64px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 69'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,514.581,516.44)" />
        <text
          x="495.96px"
          y="516.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-18'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,535.581,453.44)" />
        <text
          x="516.96px"
          y="453.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-17'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,515.901,425.6)" />
        <text
          x="497.28px"
          y="425.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-14'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,453.501,523.28)" />
        <text
          x="434.88px"
          y="523.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-21'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,422.541,494.24)" />
        <text
          x="403.92px"
          y="494.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-22'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,391.341,513.92)" />
        <text
          x="372.72px"
          y="513.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-09'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,360.861,500)" />
        <text
          x="342.24px"
          y="500px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-10'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,323.859,451.76)" />
        <text
          x="306.48px"
          y="451.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FF-05'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,377.259,417.68)" />
        <text
          x="359.88px"
          y="417.68px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FF-07'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,418.299,445.4)" />
        <text
          x="400.92px"
          y="445.4px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FF-11'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,451.059,432.32)" />
        <text
          x="433.68px"
          y="432.32px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FF-13'}
        </text>
        <g transform="matrix(1,0,0,1,-4.86626,5.49715)">
          <g transform="matrix(6.98148,0,0,6.98148,749.421,473.36)" />
          <text
            x="730.8px"
            y="473.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-55'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,765.501,519.32)" />
        <text
          x="741.84px"
          y="519.32px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-56A'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,731.181,538.04)" />
        <text
          x="712.56px"
          y="538.04px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-58'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,699.861,538.04)" />
        <text
          x="681.24px"
          y="538.04px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-59'}
        </text>
        <g transform="matrix(1,0,0,1,3.30921,0.341238)">
          <g transform="matrix(6.98148,0,0,6.98148,657.861,521.84)" />
          <text
            x="639.24px"
            y="521.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-60'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,639.021,508.28)" />
        <text
          x="620.4px"
          y="508.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-62'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,828.861,375.44)" />
        <text
          x="810.24px"
          y="375.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-50'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,864.861,415.28)" />
        <text
          x="846.24px"
          y="415.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-48'}
        </text>
        <g transform="matrix(1,0,0,1,-1.10417,-1.41876)">
          <g transform="matrix(6.98148,0,0,6.98148,514.221,244.52)" />
          <text
            x="495.6px"
            y="244.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-29'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,443.181,203)" />
        <text
          x="424.56px"
          y="203px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-27'}
        </text>
        <g>
          <text
            x="349.8px"
            y="239.24px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 26'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,279.282,244.64)" />
          <text
            x="253.68px"
            y="244.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 25D'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,220.362,272.96)" />
        <text
          x="194.76px"
          y="272.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 25C'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,193.362,312.08)" />
        <text
          x="167.76px"
          y="312.08px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 25B'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,174.042,361.28)" />
        <text
          x="148.44px"
          y="361.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 25A'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,233.379,460.28)" />
        <text
          x="216px"
          y="460.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FF-03'}
        </text>
        <g transform="matrix(1,0,0,1,-1.10417,20.5412)">
          <g transform="matrix(6.98148,0,0,6.98148,546.261,222.56)" />
          <text
            x="527.64px"
            y="222.56px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-32'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-1.10417,-2.97876)">
          <g transform="matrix(6.98148,0,0,6.98148,575.901,246.08)" />
          <text
            x="557.28px"
            y="246.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-33'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-2.57472,2.71227)">
          <g transform="matrix(6.98148,0,0,6.98148,731.301,462.92)" />
          <text
            x="712.68px"
            y="462.92px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-54'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-3.47815,3.81756)">
          <g transform="matrix(6.98148,0,0,6.98148,860.421,490.52)" />
          <text
            x="836.76px"
            y="490.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-66A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-2.09458,0.347631)">
          <g transform="matrix(6.98148,0,0,6.98148,841.701,564.8)" />
          <text
            x="823.08px"
            y="564.8px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-67'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL2">
        <g transform="matrix(1,0,0,1,-6.83618,2.77887)">
          <g transform="matrix(5.58516,0,0,5.58516,457.722,305)" />
          <text
            x="434.76px"
            y="305px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '5.585px',
            }}
          >
            {'FFR-02A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-7.76917,1.26312)">
          <g transform="matrix(6.516,0,0,6.516,128.524,580.88)" />
          <text
            x="106.44px"
            y="580.88px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FF-01B'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-27.6404,33.6468)">
          <g transform="matrix(6.516,0,0,6.516,132.147,580.88)" />
          <text
            x="106.44px"
            y="580.88px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
            <tspan x="124.898px " y="580.88px ">
              {'2'}
            </tspan>
            {'4'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-27.6404,49.6282)">
          <g transform="matrix(6.516,0,0,6.516,132.147,580.88)" />
          <text
            x="106.44px"
            y="580.88px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
            <tspan x="124.898px " y="580.88px ">
              {'2'}
            </tspan>
            {'3'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-8.24418,67.6892)">
          <g transform="matrix(5,0,0,5,125.888,579.795)" />
          <text
            x="106.44px"
            y="579.795px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST'}
            <tspan x="118.662px 120.327px " y="579.795px 579.795px ">
              {'-2'}
            </tspan>
            {'2'}
          </text>
        </g>
        <g transform="matrix(-0.00222338,-0.999998,0.999998,-0.00222338,-476.767,781.949)">
          <g transform="matrix(5,0,0,5,125.888,579.795)" />
          <text
            x="106.44px"
            y="579.795px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST'}
            <tspan x="118.662px 120.327px " y="579.795px 579.795px ">
              {'-2'}
            </tspan>
            {'1'}
          </text>
        </g>
        <g transform="matrix(-0.00186277,-0.999998,0.999998,-0.00186277,-463.044,781.903)">
          <g transform="matrix(5,0,0,5,125.888,579.795)" />
          <text
            x="106.44px"
            y="579.795px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST'}
            <tspan x="118.662px 120.327px " y="579.795px 579.795px ">
              {'-2'}
            </tspan>
            {'0'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,519.141,385.4)" />
        <text
          x="495.48px"
          y="385.4px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FFR-03'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,677.301,387.68)" />
        <text
          x="653.64px"
          y="387.68px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FFR-04'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,698.802,308.6)" />
        <text
          x="673.2px"
          y="308.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FFR- 01'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,746.302,323.12)" />
        <text
          x="717.6px"
          y="323.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FFR-01A'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,494.845,632.96)" />
        <text
          x="482.04px"
          y="632.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'82A'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,494.816,625.88)" />
        <text
          x="483.96px"
          y="625.88px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,513.945,632.96)" />
        <text
          x="506.181px"
          y="632.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'82'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,516.776,625.88)" />
        <text
          x="505.92px"
          y="625.88px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL3">
        <g transform="matrix(6.98148,0,0,6.98148,817.241,681.32)" />
        <text
          x="796.68px"
          y="681.32px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 76'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL4">
        <g transform="matrix(6.98148,0,0,6.98148,656.682,427.04)" />
        <text
          x="631.08px"
          y="427.04px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 64B'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL5">
        <g transform="matrix(6.98148,0,0,6.98148,691.645,435.92)" />
        <text
          x="678.84px"
          y="435.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'53B'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,693.056,428.24)" />
        <text
          x="682.2px"
          y="428.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL6">
        <g transform="matrix(6.98148,0,0,6.98148,723.141,439.16)" />
        <text
          x="699.48px"
          y="439.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-53A'}
        </text>
      </g>
      <g transform="matrix(1,0,0,1,-3.81975,-0.119036)">
        <g id="_1A_UNIT_LABEL7">
          <g transform="matrix(6.98148,0,0,6.98148,635.082,490.04)" />
          <text
            x="609.48px"
            y="490.04px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 62A'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL8">
        <g transform="matrix(1,0,0,1,-4.42723,6.78985)">
          <g transform="matrix(6.98148,0,0,6.98148,621.387,248)" />
          <text
            x="597.72px"
            y="248px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-34A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,0.544489)">
          <g transform="matrix(6.98148,0,0,6.98148,266.781,627.32)" />
          <text
            x="248.16px"
            y="627.32px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-89'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL9">
        <g transform="matrix(6.98148,0,0,6.98148,765.226,485.48)" />
        <text
          x="752.421px"
          y="485.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'55A'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL10">
        <g transform="matrix(6.98148,0,0,6.98148,483.776,507.56)" />
        <text
          x="472.92px"
          y="507.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL11">
        <g transform="matrix(6.98148,0,0,6.98148,614.781,449.24)" />
        <text
          x="596.16px"
          y="449.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-63'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL12">
        <g transform="matrix(1,0,0,1,-0.682329,3.47631)">
          <g transform="matrix(6.98148,0,0,6.98148,832.941,528.8)" />
          <text
            x="814.32px"
            y="528.8px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-66'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-6.16217,10.88)">
          <g transform="matrix(6.98148,0,0,6.98148,835.488,504.44)" />
          <text
            x="811.821px"
            y="504.44px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-66B'}
          </text>
        </g>
        <g>
          <text
            x="555.36px"
            y="631.28px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 81B'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,549.642,631.64)" />
          <text
            x="524.04px"
            y="631.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 81C'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL13">
        <g transform="matrix(1,0,0,1,-7.76917,0)">
          <g transform="matrix(6.516,0,0,6.516,128.524,540.8)" />
          <text
            x="106.44px"
            y="540.8px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FF-01A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0.694857,10.8672)">
          <g transform="matrix(6.516,0,0,6.516,175.084,616.88)" />
          <text
            x="153px"
            y="616.88px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FF-01C'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,0.0672095)">
          <g transform="matrix(6.516,0,0,6.516,215.764,627.68)" />
          <text
            x="193.68px"
            y="627.68px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FF-01D'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL14">
        <g transform="matrix(6.516,0,0,6.516,144.099,467.48)" />
        <text
          x="126.72px"
          y="467.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FF-01'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL15">
        <g transform="matrix(1,0,0,1,-0.251299,2.56766)">
          <text
            x="653.64px"
            y="535.88px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,663.445,543.801)" />
          <text
            x="650.64px"
            y="543.801px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'60A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,2.58622,0.0623463)">
          <g transform="matrix(6.98148,0,0,6.98148,652.821,272.36)" />
          <text
            x="629.16px"
            y="272.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-34C'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL16">
        <g transform="matrix(6.98148,0,0,6.98148,733.841,658.52)" />
        <text
          x="713.28px"
          y="658.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF- 78'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,763.341,547.28)" />
        <text
          x="744.72px"
          y="547.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-56'}
        </text>
      </g>
      <g id="_1A_UNIT_LABEL17">
        <g transform="matrix(6.98148,0,0,6.98148,765.197,479.84)" />
        <text
          x="754.341px"
          y="479.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-'}
        </text>
        <g transform="matrix(1,0,0,1,4.27307,3.23658)">
          <g transform="matrix(6.98148,0,0,6.98148,758.448,497.48)" />
          <text
            x="734.781px"
            y="497.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-55B'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL18">
        <g transform="matrix(1,0,0,1,-0.496734,0.616184)">
          <g transform="matrix(6.98148,0,0,6.98148,856.601,668.84)" />
          <text
            x="836.04px"
            y="668.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 75'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.496734,-11.9838)">
          <g transform="matrix(6.98148,0,0,6.98148,887.921,681.44)" />
          <text
            x="867.36px"
            y="681.44px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF- 73'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL19">
        <g transform="matrix(1,0,0,1,-1.10417,18.6212)">
          <g transform="matrix(6.98148,0,0,6.98148,483.141,224.48)" />
          <text
            x="464.52px"
            y="224.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-28'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,648.741,193.76)" />
        <text
          x="630.12px"
          y="193.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-35'}
        </text>
        <g transform="matrix(1,0,0,1,0,1.62985)">
          <g transform="matrix(6.98148,0,0,6.98148,722.061,253.16)" />
          <text
            x="703.44px"
            y="253.16px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-36'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,780.621,270.92)" />
        <text
          x="762px"
          y="270.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-37'}
        </text>
        <g transform="matrix(-0.00366828,-0.999993,0.999993,-0.00366828,485.285,996.015)">
          <g transform="matrix(5,0,0,5,781.449,269.502)" />
          <text
            x="762px"
            y="269.502px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST'}
            <tspan x="774.222px 775.888px " y="269.502px 269.502px ">
              {'-3'}
            </tspan>
            {'2'}
          </text>
        </g>
        <g transform="matrix(0.983869,0.17889,-0.17889,0.983869,55.5273,-165.129)">
          <g transform="matrix(4,0,0,4,777.56,268.786)" />
          <text
            x="762px"
            y="268.786px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 4,
            }}
          >
            {'FFST'}
            <tspan x="771.778px 773.11px " y="268.786px 268.786px ">
              {'-3'}
            </tspan>
            {'1'}
          </text>
        </g>
        <g transform="matrix(0.697422,-0.71666,0.71666,0.697422,25.6212,610.218)">
          <text
            x="762px"
            y="269.502px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST'}
            <tspan x="774.222px " y="269.502px ">
              {'-'}
            </tspan>
          </text>
          <g transform="matrix(5,0,0,5,767.562,276.483)" />
          <text
            x="762px"
            y="276.483px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'30'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,806.301,305.6)" />
        <text
          x="787.68px"
          y="305.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-38'}
        </text>
        <g>
          <text
            x="836.88px"
            y="319.28px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-40'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,877.221,335.121)" />
          <text
            x="858.6px"
            y="335.121px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-41'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,899.421,358.28)" />
        <text
          x="880.8px"
          y="358.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-42'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,912.861,385.04)" />
        <text
          x="894.24px"
          y="385.04px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FF-43'}
        </text>
        <g transform="matrix(1,0,0,1,-1.31212,-2.17668)">
          <g transform="matrix(6.98148,0,0,6.98148,931.941,446.48)" />
          <text
            x="908.28px"
            y="446.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-47A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,1.90332)">
          <g transform="matrix(6.98148,0,0,6.98148,961.821,442.4)" />
          <text
            x="943.2px"
            y="442.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-47'}
          </text>
        </g>
      </g>
      <g id="_1A_UNIT_LABEL20">
        <g transform="matrix(1,0,0,1,-3.28394,2.77887)">
          <g transform="matrix(5.58516,0,0,5.58516,489.522,305)" />
          <text
            x="466.56px"
            y="305px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '5.585px',
            }}
          >
            {'FFR-02B'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-2.87678,2.77887)">
          <g transform="matrix(5.58516,0,0,5.58516,520.602,305)" />
          <text
            x="497.64px"
            y="305px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '5.585px',
            }}
          >
            {'FFR-02C'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-4.26236,1.8451)">
          <g transform="matrix(5.58516,0,0,5.58516,554.369,305.96)" />
          <text
            x="535.44px"
            y="305.96px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '5.585px',
            }}
          >
            {'FFR-02'}
          </text>
        </g>
        <g>
          <text
            x="411px"
            y="242px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,423.445,250.761)" />
          <text
            x="410.64px"
            y="250.761px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'27A'}
          </text>
        </g>
        <g transform="matrix(0.7174,-0.696662,0.696662,0.7174,38.6711,668.971)">
          <g transform="matrix(4,0,0,4,851.941,286.772)" />
          <text
            x="836.16px"
            y="286.772px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 4,
            }}
          >
            {'FFST-'}
            <tspan x="847.493px " y="286.772px ">
              {'2'}
            </tspan>
            {'9'}
          </text>
        </g>
        <g transform="matrix(0.707925,0.706287,-0.706287,0.707925,616.43,-551.275)">
          <g transform="matrix(6.98148,0,0,6.98148,989.728,468.2)" />
          <text
            x="966.84px"
            y="468.2px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FFT-'}
            <tspan x="981.963px " y="468.2px ">
              {'4'}
            </tspan>
            {'7'}
          </text>
        </g>
        <g>
          <text
            x="429px"
            y="384.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFT-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,439.967,391.156)" />
          <text
            x="432.72px"
            y="391.156px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'11'}
          </text>
        </g>
        <g transform="matrix(6.98148,0,0,6.98148,484.186,516.32)" />
        <text
          x="471.381px"
          y="516.32px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'18A'}
        </text>
        <g transform="matrix(6.98148,0,0,6.98148,505.286,561.32)" />
        <text
          x="482.4px"
          y="561.32px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.981px',
          }}
        >
          {'FFT-'}
          <tspan x="497.52px " y="561.32px ">
            {'1'}
          </tspan>
          {'8'}
        </text>
        <g>
          <text
            x="522px"
            y="484.76px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FF-'}
          </text>
          <g transform="matrix(6.98148,0,0,6.98148,533.266,493.641)" />
          <text
            x="520.461px"
            y="493.641px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'18B'}
          </text>
        </g>
        <g transform="matrix(0.693574,0.720385,-0.720385,0.693574,478.799,-52.592)">
          <g transform="matrix(6.98148,0,0,6.98148,318.088,536.36)" />
          <text
            x="295.2px"
            y="536.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FFT-'}
            <tspan x="310.323px " y="536.36px ">
              {'1'}
            </tspan>
            {'0'}
          </text>
        </g>
        <g transform="matrix(0.756551,-0.653935,0.653935,0.756551,-125.143,696.112)">
          <g transform="matrix(5,0,0,5,889.887,505.662)" />
          <text
            x="865.44px"
            y="505.662px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFT-'}
            <tspan x="876.271px " y="505.662px ">
              {'6'}
            </tspan>
            {'6A-1'}
          </text>
        </g>
        <g transform="matrix(0.996384,-0.0849698,0.0849698,0.996384,-38.3808,80.3647)">
          <g transform="matrix(5,0,0,5,853.767,471.342)" />
          <text
            x="829.32px"
            y="471.342px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFT-'}
            <tspan x="840.151px " y="471.342px ">
              {'6'}
            </tspan>
            {'6A-2'}
          </text>
        </g>
        <g transform="matrix(0.00731498,-0.999973,0.999973,0.00731498,299.43,1414.68)">
          <g transform="matrix(6.98148,0,0,6.98148,876.688,553.4)" />
          <text
            x="853.8px"
            y="553.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FFT-'}
            <tspan x="868.923px " y="553.4px ">
              {'6'}
            </tspan>
            {'7'}
          </text>
        </g>
        <g transform="matrix(0.98172,-0.190331,0.190331,0.98172,-93.5494,118.545)">
          <g transform="matrix(6.98148,0,0,6.98148,577.406,524.24)" />
          <text
            x="554.52px"
            y="524.24px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.981px',
            }}
          >
            {'FFT-'}
            <tspan x="569.64px " y="524.24px ">
              {'6'}
            </tspan>
            {'2'}
          </text>
        </g>
        <g transform="matrix(0.366625,0.930369,-0.930369,0.366625,627.212,188.708)">
          <g transform="matrix(6.516,0,0,6.516,187.351,557.6)" />
          <text
            x="161.64px"
            y="557.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFT'}
            <tspan x="173.224px 175.395px " y="557.6px 557.6px ">
              {'-0'}
            </tspan>
            {'1A'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-5.9231,8.55141)">
          <g transform="matrix(6.516,0,0,6.516,161.907,662.48)" />
          <text
            x="136.2px"
            y="662.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
            <tspan x="154.661px " y="662.48px ">
              {'1'}
            </tspan>
            {'9'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-2.61174,-0.080382)">
          <g transform="matrix(6.516,0,0,6.516,214.827,671.24)" />
          <text
            x="189.12px"
            y="671.24px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
            <tspan x="207.578px " y="671.24px ">
              {'8'}
            </tspan>
            {'9'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,0,-0.080382)">
          <g transform="matrix(6.516,0,0,6.516,306.507,671.24)" />
          <text
            x="280.8px"
            y="671.24px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
            <tspan x="299.258px " y="671.24px ">
              {'8'}
            </tspan>
            {'7'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,1.96419,-0.080382)">
          <g transform="matrix(6.516,0,0,6.516,361.958,671.24)" />
          <text
            x="334.44px"
            y="671.24px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
            <tspan x="352.898px " y="671.24px " />
            {'86'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,7.80199,-0.080382)">
          <g transform="matrix(5,0,0,5,259.006,670.155)" />
          <text
            x="239.28px"
            y="670.155px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST-'}
            <tspan x="253.444px " y="670.155px ">
              {'8'}
            </tspan>
            {'8'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,5.02769,0.399618)">
          <g transform="matrix(5,0,0,5,401.636,669.675)" />
          <text
            x="380.52px"
            y="669.675px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST-'}
            <tspan x="394.684px " y="669.675px " />
            {'04'}
          </text>
        </g>
        <g transform="matrix(-4.72065e-17,-1,1,2.66562e-17,1.63037,-1.5322)">
          <g transform="matrix(5,0,0,5,-670.404,423.115)" />
          <text
            x="-691.52px"
            y="423.115px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST-'}
            <tspan x="-677.356px " y="423.115px " />
            {'05'}
          </text>
        </g>
        <g transform="matrix(6.516,0,0,6.516,513.638,684.68)" />
        <text
          x="486.12px"
          y="684.68px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FFST-'}
          <tspan x="504.578px " y="684.68px " />
          {'06'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,557.918,680.12)" />
        <text
          x="530.4px"
          y="680.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FFST-'}
          <tspan x="548.858px " y="680.12px " />
          {'07'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,602.558,680.12)" />
        <text
          x="575.04px"
          y="680.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'FFST-'}
          <tspan x="593.498px " y="680.12px " />
          {'08'}
        </text>
        <g transform="matrix(1,0,0,1,-3.86913,4.49719)">
          <g transform="matrix(5,0,0,5,639.01,674.715)" />
          <text
            x="619.56px"
            y="674.715px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST'}
            <tspan x="631.784px 633.449px " y="674.715px 674.715px ">
              {'-0'}
            </tspan>
            {'9'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,1.39547,3.09219)">
          <g transform="matrix(4,0,0,4,674,674.479)" />
          <text
            x="658.44px"
            y="674.479px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 4,
            }}
          >
            {'FFST'}
            <tspan x="668.219px 669.552px " y="674.479px 674.479px ">
              {'-1'}
            </tspan>
            {'0'}
          </text>
        </g>
        <g>
          <text
            x="531.96px"
            y="707.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,543.767,713.84)" />
          <text
            x="536.52px"
            y="713.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'17'}
          </text>
        </g>
        <g>
          <text
            x="553.92px"
            y="707.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,565.727,713.84)" />
          <text
            x="558.48px"
            y="713.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'16'}
          </text>
        </g>
        <g>
          <text
            x="576.36px"
            y="707.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,588.167,713.84)" />
          <text
            x="580.92px"
            y="713.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'15'}
          </text>
        </g>
        <g>
          <text
            x="597px"
            y="707.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,608.807,713.84)" />
          <text
            x="601.56px"
            y="713.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'14'}
          </text>
        </g>
        <g>
          <text
            x="619.68px"
            y="707.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,631.487,713.84)" />
          <text
            x="624.24px"
            y="713.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'13'}
          </text>
        </g>
        <g>
          <text
            x="646.92px"
            y="707.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,658.727,713.84)" />
          <text
            x="651.48px"
            y="713.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'12'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,2.33527,0.776253)">
          <g transform="matrix(5,0,0,5,695.086,697.635)" />
          <text
            x="675.36px"
            y="697.635px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST-'}
            <tspan x="689.524px " y="697.635px ">
              {'1'}
            </tspan>
            {'1'}
          </text>
        </g>
        <g transform="matrix(-0.00128208,-0.999999,0.999999,-0.00128208,49.0926,1391.62)">
          <g transform="matrix(5,0,0,5,695.086,697.635)" />
          <text
            x="675.36px"
            y="697.635px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST-'}
            <tspan x="689.524px " y="697.635px ">
              {'3'}
            </tspan>
            {'4'}
          </text>
        </g>
        <g transform="matrix(0.00462788,-0.999989,0.999989,0.00462788,61.2301,1387.56)">
          <g transform="matrix(5,0,0,5,695.086,697.635)" />
          <text
            x="675.36px"
            y="697.635px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFST-'}
            <tspan x="689.524px " y="697.635px ">
              {'3'}
            </tspan>
            {'5'}
          </text>
        </g>
        <g>
          <text
            x="1013.52px"
            y="691.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,1025.33,697.52)" />
          <text
            x="1018.08px"
            y="697.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'27'}
          </text>
        </g>
        <g>
          <text
            x="1027.68px"
            y="676.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,1039.49,682.64)" />
          <text
            x="1032.24px"
            y="682.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'28'}
          </text>
        </g>
        <g transform="matrix(1,0,0,1,-0.460776,-2.90503)">
          <text
            x="718.32px"
            y="707.72px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'FFST-'}
          </text>
          <g transform="matrix(6.516,0,0,6.516,730.127,713.84)" />
          <text
            x="722.88px"
            y="713.84px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '6.516px',
            }}
          >
            {'33'}
          </text>
        </g>
      </g>
      <g transform="matrix(0.683496,-0.729954,0.729954,0.683496,-165.428,393.284)">
        <g id="_1A_UNIT_LABEL21">
          <g transform="matrix(5,0,0,5,370.392,379.635)" />
          <text
            x="354px"
            y="379.635px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: 5,
            }}
          >
            {'FFT-'}
            <tspan x="364.831px " y="379.635px ">
              {'0'}
            </tspan>
            {'7'}
          </text>
        </g>
      </g>
    </svg>
  );
};

export default FirstFloor;
