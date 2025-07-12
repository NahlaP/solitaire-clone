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
        <g id="mall_border">
          <g transform="matrix(0.12,0,0,0.12,0,-17.08)">
            <path
              d="M537,5942L596,5942L596,5896L318,5896L318,3876L708,3486L1114,3502L1114,3182L975,3182L772,2929L1086,2102L1474,1804L1748,1594L2152,1493L2260,1810L2395,1759L2552,1759L2534,1262L3881,1262L4604,1461L4604,1787L4707,1787L4707,1740L4649,1740L4650,1425L3887,1217L2610,1216L2489,1235L2507,1717L2377,1717L2286,1752L2185,1437L1728,1549L1044,2069L714,2938L946,3229L1038,3229L1039,3457L698,3438L274,3859L270,5943L537,5942"
              style={{
                fill: 'none',
                fillRule: 'nonzero',
                stroke: 'black',
                strokeWidth: 6,
              }}
            />
          </g>
          <g transform="matrix(0.12,0,0,0.12,0,24.68)">
            <path
              d="M4707,1392L4707,1439L4810,1439L4807,1080L5904,964L5982,956L6729,1703L6773,1968L6952,2045L7107,1950L7380,2143L7540,2354L7687,2476L7748,2526L7904,2770L8182,3055L8229,3103L8187,3446L8650,3897L8697,3793L9654,4756L9013,5406L8857,5564L8662,5761L8599,5817L596,5817L596,5594L537,5594L528,5894L857,5896L951,5879L1141,5886L1321,5897L1603,5919L1998,5877L2280,5901L2666,5887L2976,5823L8465,5822L8615,5861L8919,5622L9697,4845L9735,4729L8677,3708L8613,3850L8236,3474L8277,3081L7206,1835L6947,1997L6811,1937L6774,1718L6786,1692L5997,892L4900,1007L4760,1040L4763,1085L4763,1392L4707,1392"
              style={{
                fill: 'none',
                fillRule: 'nonzero',
                stroke: 'black',
                strokeWidth: 6,
              }}
            />
          </g>
        </g>
        <g id="front_of_house_2" transform="matrix(0.12,0,0,0.12,0,54.68)">
          <path
            d="M3865,4414L3952,4414L3952,4353L4586,4462L5098,4416L5115,4420L6452,4740L7154,4909L7453,4794L7458,4808L7529,4781L7515,4747L7487,4758L7171,4441L7180,4431L7138,4389L7124,4403L7157,4436L7148,4446L6671,4332L6671,3689L6718,3642L6728,3652L6756,3623L6746,3613L6822,3538L6848,3564L6867,3545L6841,3518L6843,3516L6803,3476L6893,3386L7254,3355L7307,3408L7644,3275L7559,2954L7586,2928L7588,2930L7615,2902L7565,2851L7539,2877L7458,2571L7455,2568L7454,2565L7207,2444L7082,2194L6856,2170L6858,2148L6878,2128L6830,2079L6765,2144L6752,2131L6737,2146L6736,2157L6538,2136L6383,1982L6393,1972L6365,1944L6355,1954L6203,1802L6243,1762L6243,1652L6162,1652L6162,1731L6147,1746L6124,1723L3334,1723L3334,1680L3317,1680L3317,1652L3246,1652L3246,1723L2983,1725L2983,1988L3052,1988L3052,2520L2983,2520L2983,2640L2980,2640L2980,2665L3015,2700L3017,2698L3197,2878L2615,3460L2318,3460L2318,3365L2326,3365L2326,3325L2360,3325L2360,3308L2333,3308L2333,3252L2316,3252L2316,3160L1945,3160L1962,3302L1935,3302L1935,3332L1952,3332L1966,3330L2003,3629L1187,3788L1169,3788L1169,3774L1120,3774L1120,4337L1846,4337L1846,4368L1926,4368L1926,4337L3865,4337L3865,4414"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="front_of_house_1" transform="matrix(0.12,0,0,0.12,0,215.36)">
          <path
            d="M8250,3180L8312,3121L8285,3094L8640,2298L8187,1857L8184,1860L8171,1874L8161,1864L8074,1898L7398,2159L7416,2227L7219,2399L7141,2399L7141,2588L7226,2588L7226,2781L7311,2865L7238,2938L7658,3356L7667,3352L7672,3365L7949,3259L8223,3153L8250,3180"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-166.84)">
          <path
            d="M1114,4750L1314,4758L1314,4760L1643,4774L1643,4771L1838,4779L1929,4869L1930,4869L1930,4881L2316,4881L2316,4868L2314,4868L2314,4784L2649,4784L2670,4763L2687,4780L2698,4769L2674,4745L2829,4591L2853,4614L2863,4604L2844,4586L2851,4579L2815,4542L2908,4450L2908,3834L2976,3834L2976,3571L2634,3573L2634,3562L2617,3562L2617,3526L2537,3526L2537,3539L2540,3539L2540,3573L2489,3573L2049,3709L1789,3969L1705,4244L1691,4240L1679,4278L1693,4282L1648,4430L1383,4430L1383,4498L1184,4498L1184,4544L1113,4544L1114,4750"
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
        <g id="back_of_house_13" transform="matrix(0.12,0,0,0.12,0,450.44)">
          <path
            d="M1297,1881L3250,1879L3250,2147L3320,2147L3320,2028L3787,2028L3787,2045L3811,2045L3811,2028L3942,2028L3944,1508L3944,1487L3955,1487L3955,1129L3952,1129L3952,1116L3850,1116L3850,1156L3861,1156L3861,1486L3874,1486L3874,1958L3584,1958L3584,1936L3512,1936L3512,1958L3425,1958L3425,1697L3348,1697L3348,1782L3089,1782L3089,1777L3049,1777L3049,1788L2888,1788L2888,1813L2438,1813L2438,1800L2425,1800L2425,1813L1921,1813L1921,1697L1827,1695L1827,1813L1577,1813L1577,1801L1537,1800L1537,1813L1372,1813L1372,1788L1336,1788L1336,1813L1297,1813L1297,1881"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_12" transform="matrix(0.12,0,0,0.12,0,484.52)">
          <path
            d="M3943,1482L4263,1482L4263,1510L4308,1510L4308,1482L4661,1482L4661,1510L4753,1510L4753,1482L5066,1481L5066,1493L5106,1493L5106,1510L5151,1510L5151,1482L5294,1482L5294,1594L5524,1594L5524,1566L5479,1566L5479,1486L5584,1486L5584,1453L5479,1453L5479,1464L5404,1464L5404,1486L5371,1486L5371,1391L5291,1391L5291,1413L4917,1413L4917,1385L4763,1385L4763,1413L4386,1413L4386,1385L4231,1386L4231,1413L4125,1413L4125,1385L4050,1385L4050,1413L3943,1413L3943,1482"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_11" transform="matrix(0.12,0,0,0.12,0,554.12)">
          <path
            d="M4321,1406L4386,1406L4386,1094L4528,1094L4528,1123L4574,1123L4574,1094L4721,1094L4721,1123L4766,1123L4766,1094L4913,1094L4913,1123L4959,1123L4959,1094L5060,1094L5060,1123L5105,1123L5106,1094L5325,1094L5325,1123L5371,1123L5371,1094L5521,1094L5521,1123L5613,1123L5613,1094L6434,1094L6434,1014L6252,1014L6252,993L6090,993L6090,1014L5714,1014L5714,993L5651,993L5651,1014L4308,1014L4308,1094L3943,1094L3942,1164L3945,1164L3945,1175L3986,1175L3986,1164L4321,1164L4321,1406"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_10" transform="matrix(0.12,0,0,0.12,0,-105.4)">
          <path
            d="M7615,4236L7706,4145L7823,4262L7803,4282L7855,4335L8046,4144L8112,4210L8182,4139L7904,3854L7748,3610L7687,3560L7613,3633L7669,3688L7789,3808L7802,3845L7775,3872L7819,3918L8009,4107L7875,4240L7685,4050L7557,4177L7615,4236"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_9" transform="matrix(0.12,0,0,0.12,0,-264.4)">
          <path
            d="M6878,4787L7176,4489L7248,4561L7232,4577L7285,4629L7299,4615L7440,4754L7424,4770L7479,4823L7537,4766L7540,4763L7380,4552L7167,4401L7052,4516L7020,4484L7000,4504L6952,4454L6820,4397L6817,4399L6767,4449L6872,4554L6912,4514L6983,4585L6830,4738L6878,4787"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_8" transform="matrix(0.12,0,0,0.12,0,-449.68)">
          <path
            d="M6162,5855L6243,5855L6243,5577L6272,5577L6272,5531L6243,5531L6243,5344L6319,5344L6371,5395L6351,5415L6383,5448L6403,5428L6468,5492L6448,5513L6492,5557L6512,5537L6608,5625L6592,5641L6650,5695L6709,5636L5982,4909L5904,4917L5904,5000L5875,5000L5875,5100L5922,5100L5923,5122L5997,5122L5997,5099L6069,5099L6162,5192L6162,5855"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_7" transform="matrix(0.12,0,0,0.12,0,-451.36)">
          <path
            d="M2537,5897L2617,5897L2617,5026L2792,5026L2792,4959L2842,4959L2842,4980L2910,4980L2910,5417L3127,5417L3127,5440L3246,5440L3246,5869L3317,5869L3317,4958L3490,4957L3490,4979L3583,4979L3583,4958L3777,4957L3777,4979L3866,4979L3866,4958L4237,5059L4237,5124L4334,5124L4334,5070L4308,5070L4308,4997L3881,4881L3250,4881L3250,5332L2976,5332L2976,4881L2534,4881L2552,5378L2514,5378L2514,5455L2537,5455L2537,5897"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_6" transform="matrix(0.12,0,0,0.12,0,-297.4)">
          <path
            d="M1122,5097L1225,5097L1225,5001L951,5002L1094,4655L1095,4636L1112,4636L1119,4628L1135,4645L1179,4600L1163,4584L1259,4488L1215,4444L1199,4460L1137,4398L1086,4438L845,5071L1122,5071L1122,5097"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_5" transform="matrix(0.12,0,0,0.12,0,-396.4)">
          <path
            d="M5497,5482L5635,5482L5637,4838L5570,4838L5570,4861L5535,4861L5535,5308L5494,5308L5494,5433L5497,5433L5497,5482"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_4" transform="matrix(0.12,0,0,0.12,0,318.32)">
          <path
            d="M3348,2798L3466,2798L3466,2827L3511,2827L3511,2721L3329,2721L3329,2692L3171,2692L3171,2721L2787,2721L2787,2697L2641,2697L2641,2721L2316,2721L2316,2694L2242,2694L2242,2709L2202,2709L2202,2721L2183,2721L2183,2701L2095,2701L2095,2721L1911,2721L1911,2171L1844,2171L1844,2185L1832,2185L1832,2225L1844,2225L1844,2721L1735,2721L1735,2698L1569,2698L1569,2721L1386,2721L1386,2698L1309,2698L1309,2721L1229,2721L1229,2749L1195,2749L1195,2789L1229,2789L1229,2914L918,2914L918,2885L863,2885L863,2914L795,2914L795,2885L749,2885L749,2914L673,2914L673,2616L702,2616L702,2570L389,2570L389,2494L418,2494L418,2448L389,2448L389,2328L418,2328L418,2282L389,2282L389,2237L400,2237L400,2197L432,2197L432,1917L455,1917L455,1848L432,1848L432,1801L598,1801L598,1503L609,1503L609,1463L620,1463L620,1394L598,1394L598,1382L532,1382L532,1747L318,1748L318,2644L596,2644L596,2982L1297,2982L1297,2794L1337,2794L1337,2822L1377,2822L1377,2794L2102,2798L2102,2827L2147,2827L2147,2798L2572,2798L2572,2827L2663,2827L2663,2798L3089,2798L3089,2827L3134,2827L3134,2798L3348,2798"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_3" transform="matrix(0.12,0,0,0.12,0,470.48)">
          <path
            d="M8248,1056L8349,1158L8341,1165L8371,1194L8434,1258L8443,1249L8477,1283L8486,1274L8897,1685L8817,1766L8798,1748L8766,1780L8784,1799L8770,1813L8752,1795L8720,1827L8738,1845L8646,1937L8472,1763L8474,1761L8336,1761L8336,1734L8267,1734L8268,1761L7895,1761L7895,1988L7884,1988L7884,2028L7608,2028L7608,2006L7534,2006L7534,2028L7497,2028L7497,2006L7422,2006L7422,2028L7118,2028L7118,2006L7042,2006L7042,2011L7008,2011L7008,2029L6434,2029L6434,2000L6380,2000L6379,2028L6303,2028L6303,2000L6257,2000L6256,2028L6215,2028L6215,2017L6175,2017L6175,2002L6090,2002L6090,2028L5973,2028L5973,1791L5895,1791L5895,1847L5882,1847L5882,1860L5567,1860L5567,2028L4386,2028L4386,2103L5633,2103L5633,1926L5907,1926L5907,2102L7958,2101L7958,1827L8444,1827L8662,2046L9013,1691L8873,1552L9061,1364L9006,1309L8819,1498L8695,1373L8713,1355L8664,1307L8646,1325L8314,993L8248,1056"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_2" transform="matrix(0.12,0,0,0.12,0,100.88)">
          <path
            d="M5556,2570L5556,2616L5560,2616L5560,3559L5558,3559L5558,3606L5638,3606L5638,3559L5637,3559L5637,2617L5640,2617L5640,2570L5556,2570"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g id="back_of_house_1" transform="matrix(0.12,0,0,0.12,0,78.08)">
          <path
            d="M3773,2744L3773,2790L3779,2790L3779,3576L3773,3576L3773,3622L3854,3622L3854,3576L3848,3576L3849,2790L3854,2790L3854,2744L3773,2744"
            style={{
              fill: 'rgb(148,148,148)',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO." />
      <g transform="matrix(0.12,0,0,0.12,0,164.24)">
        <g id="_1A_Leaseline">
          <path
            d="M2994,2978L3246,2978L3246,2670L2980,2670L2980,2935L2994,2935L2994,2978"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-110.44)">
        <g id="_1A_Leaseline1">
          <path
            d="M5101,4005L5235,4139L6053,4139L6091,3982L5324,3798L5163,3860L5101,4005"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,243.08)">
        <g id="_1A_Leaseline2">
          <path
            d="M7311,2634L7226,2550L7226,2357"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.1" />
      <g id="_1A_UNIT-NO.2" />
      <g id="_1A_UNIT-NO.3" />
      <g id="_1A_Leaseline3">
        <g transform="matrix(0.12,0,0,0.12,0,239.84)">
          <path
            d="M6154,2665L6327,2706L6462,2571L6462,2312L6162,2312L6162,2634L6154,2665"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.114766,-0.035054,-0.035054,0.114766,516.284,-89.7511)">
          <path
            d="M1446.55,4203.5L1696.45,4203.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,187.52)">
        <g id="_1A_Leaseline4">
          <path
            d="M6671,2680L6671,2820L6721,2820L6721,2807L6753,2807L6753,2820L7141,2820L7141,2634L7053,2634L7053,2680L6671,2680"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.4" />
      <g id="_1A_UNIT-NO.5" />
      <g id="_1A_Leaseline5">
        <g transform="matrix(0.12,0,0,0.12,0,396.68)">
          <path
            d="M5098,1566L4840,1589L4840,2117L4917,2117L4917,2145L5106,2145L5106,1612L5113,1581L5096,1577L5099,1566L5098,1566"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,396.56)">
          <path
            d="M4316,1566L4308,1597L4308,2053L4331,2053L4331,2076L4308,2076L4308,2118L4386,2118L4386,2146L4574,2146L4574,1629L4578,1612L4316,1566"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,399.44)">
          <path
            d="M4840,1566L4586,1589L4578,1588L4574,1605L4574,2122L4763,2122L4763,2094L4840,2094L4840,1566"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,145.64)">
          <path
            d="M3846,3103L3846,3133L4049,3133L4049,2670L3849,2670L3848,3013L3854,3013L3854,3059L3848,3059L3848,3103L3846,3103"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,146.36)">
          <path
            d="M6861,2787L6848,2800L6822,2774L6746,2849L6756,2859L6728,2888L6718,2878L6671,2925L6671,3023L7053,3023L7053,2978L6861,2787"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,272.12)">
          <path
            d="M6671,2298L6671,2115L7141,2115L7141,2193L7146,2193L7146,2234L7141,2234L7141,2343L7250,2453L7238,2465L7284,2511L7178,2617L7138,2577L7124,2591L7157,2624L7148,2634L6671,2520L6671,2427L6784,2428L6784,2343L6808,2343L6808,2300L6782,2300L6782,2302L6695,2302L6695,2298L6671,2298"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,250.4)">
          <path
            d="M7141,2374L7146,2374L7146,2415L7141,2415L7141,2524L7250,2634L7311,2573L7226,2489L7226,2296L7141,2296L7141,2374"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        {renderUnitWithTooltip(
          'FF-22',
          <g id="FF-22" transform="matrix(0.12,0,0,0.12,0,132.68)">
            <path
              d="M3511,2670L3511,3241L3246,3241L3246,3130L3287,3130L3287,3021L3246,3021L3246,2673L3499,2673"
              style={{
                fill: isHighlighted('FF-22') ? 'rgb(255, 200, 0)' : 'white',
                fillRule: 'nonzero',
                stroke: isHighlighted('FF-22') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
                strokeWidth: isHighlighted('FF-22') ? 9 : 7,
                ...getHighlightStyles('FF-22'),
              }}
            />
          </g>
        )}
        <g transform="matrix(0.12,0,0,0.12,0,-4.36)">
          <path
            d="M3779,3477L3773,3477L3773,3427L3766,3427L3766,3404L3779,3404L3779,3369L3511,3369L3511,3684L3779,3684L3779,3477"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,418.52)">
          <path
            d="M3511,2202L3584,2202L3584,2224L3874,2224L3874,1752L3861,1752L3861,1422L3850,1422L3850,1382L3865,1382L3865,1305L3511,1305L3511,1854L3540,1854L3540,1877L3511,1877L3511,2202"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-333.52)">
          <path
            d="M1137,4699L1199,4761L1215,4745L1259,4789L1243,4805L1792,5355L2053,5095L2049,5098L1474,4441L1137,4699"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.6" />
      <g id="_1A_UNIT-NO.7" />
      <g id="_1A_Leaseline6">
        <g transform="matrix(0.12,0,0,0.12,0,217.52)">
          <path
            d="M455,2757L1120,2757L1120,2447L598,2447L598,2641L432,2641L432,2688L455,2688L455,2757"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,318.44)">
          <path
            d="M389,2281L855,2281L855,2447L1125,2447L1125,2139L1120,2139L1120,1916L432,1916L432,2196L400,2196L400,2236L389,2236L389,2281"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M855,2224L1309,2224L1309,2201L1386,2201L1386,1643L1125,1643L1125,1951L855,1951L855,2224"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline7">
        <g transform="matrix(0.12,0,0,0.12,0,-37.72)">
          <path
            d="M2760,3757L2924,3921L3197,3648L3017,3468L3015,3470L2980,3435L2980,3410L2944,3410L2844,3510L2863,3528L2853,3539L2891,3577L2892,3576L2917,3600L2760,3757"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,32.6)">
          <path
            d="M2649,3122L2670,3101L2687,3118L2698,3107L2736,3144L2734,3145L2924,3335L2615,3644L2318,3644L2318,3549L2326,3549L2326,3509L2360,3509L2360,3492L2333,3492L2333,3436L2316,3436L2316,3206L2314,3206L2314,3122L2649,3122"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-436.36)">
          <path
            d="M2792,4834L2792,4901L2617,4901L2617,4955L2628,4955L2628,4995L2617,4995L2617,5808L2634,5808L2634,5819L3246,5815L3246,5315L3127,5315L3127,5292L2910,5292L2910,4855L2842,4855L2842,4834L2792,4834"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,124.52)">
          <path
            d="M2654,3266L2654,3020L3005,2670L3076,2741L3246,2741L3246,3001L2980,3001L2980,3295L2954,3295L2954,3309L2697,3309L2654,3266"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-401.68)">
          <path
            d="M1474,5009L2049,5666L2053,5663L2489,5530L2540,5530L2540,5496L2537,5496L2537,5041L2514,5041L2514,4964L2395,4964L2260,5015L2152,4698L1749,4798L1474,5009"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,145.64)">
          <path
            d="M4046,3133L4287,3133L4375,2998L4262,2885L4262,2670L4049,2670L4049,3133"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,116.12)">
          <path
            d="M4262,3131L4375,3244L4489,3068L4489,2805L4237,2805L4237,2850L4262,2850L4262,3131"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,413.84)">
        <g id="_1A_Leaseline8">
          <path
            d="M5638,2014L5903,2014L5903,1652L5912,1618L5647,1554L5637,1596L5638,2014"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.8" />
      <g id="_1A_UNIT-NO.9" />
      <g id="_1A_Leaseline9">
        <g transform="matrix(0,-0.12,-0.12,0,1094.34,1262.54)">
          <path
            d="M6210.5,2657.5L6413.5,2657.5L6413.5,2957.5L6210.5,2957.5L6210.5,2657.5"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-340)">
          <path
            d="M5208,5001L5225,5001L5225,5012L5497,5012L5497,4963L5494,4963L5494,4838L5208,4838L5208,5001"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,389.12)">
          <path
            d="M3943,2208L4050,2208L4050,2180L4125,2180L4125,1627L4132,1597L3952,1566L3952,1640L3955,1640L3955,1998L3944,1998L3943,2208"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,392.84)">
          <path
            d="M4125,2149L4125,2177L4231,2177L4231,2150L4308,2149L4308,1628L4316,1597L4132,1566L4125,1596L4125,2149"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M2980,2224L3171,2224L3171,2195L3247,2195L3247,1643L2980,1643L2980,2224"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-256.48)">
          <path
            d="M1225,4660L951,4661L1094,4314L1095,4295L1112,4295L1119,4287L1135,4304L1179,4259L1163,4243L1243,4163L1792,4713L1789,4716L1705,4991L1452,4913L1377,4913L1377,4729L1225,4729L1225,4660"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M3329,2224L3511,2224L3511,1643L3264,1643L3264,1654L3247,1654L3247,2195L3329,2195L3329,2224"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M2449,2224L2641,2224L2641,2200L2714,2200L2714,1852L2666,1852L2666,1747L2714,1747L2714,1643L2466,1643L2466,1654L2449,1654L2449,2224"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M1911,2224L2095,2224L2095,2204L2183,2204L2183,1643L1926,1643L1926,1674L1911,1674L1911,2224"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,208.76)">
          <path
            d="M5637,2800L5637,2707L5638,2707L5638,2660L5637,2660L5637,2416L5874,2416L5874,2486L5903,2486L5903,2826L5894,2861L5637,2800"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-431.92)">
          <path
            d="M4308,5734L4330,5734L4330,5778L4574,5778L4574,5534L4553,5534L4553,5504L4574,5504L4574,5244L4604,5244L4604,4918L4308,4838L4308,4908L4334,4908L4334,4980L4316,4980L4316,5172L4308,5172L4308,5734"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,216.32)">
          <path
            d="M2175,2375L2433,2633L2433,2865L2576,2865L2576,2614L2310,2349L2175,2375"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,17.0771,30.3722)">
          <path
            d="M8040.69,3176.41L8411.22,3176.41L8411.92,3261.97L8078.17,3261.97L8040.69,3176.41"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-108.64)">
          <path
            d="M3423,4086L3423,4006L3511,3920L3511,3836L3683,3836L3683,4086L3423,4086"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.050342,0.10893,0.10893,0.050342,296.602,-298.43)">
          <path
            d="M3912.43,4445.78L4188.94,4445.78L4636.57,3477.22L4409.63,3372.34L3912.43,4445.78"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.10" />
      <g id="_1A_Leaseline10">
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M2787,2224L2980,2224L2980,1643L2714,1643L2714,2200L2787,2200L2787,2224"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-383.2)">
          <path
            d="M4840,5098L4840,4838L4574,4838L4574,5098L4583,5098L4583,5128L4574,5128L4574,5372L4840,5372L4840,5128L4831,5128L4831,5098L4840,5098"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,173.96)">
          <path
            d="M3777,2854L3769,2854L3769,2823L3773,2823L3773,2777L3779,2777L3779,2671L3677,2670L3677,2712L3554,2712L3554,2670L3511,2670L3511,2897L3777,2897L3777,2854"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,125.24)">
          <path
            d="M6861,2963L7051,3153L7141,3153L7141,3135L7398,2910L7308,2820L6918,2853L6841,2930L6867,2957L6861,2963"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,480.08)">
          <path
            d="M1921,1566L2147,1566L2147,1479L2102,1479L2102,1450L1921,1450L1921,1566"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,480.08)">
          <path
            d="M2572,1479L2618,1479L2618,1566L2438,1566L2438,1553L2425,1553L2425,1566L2147,1566L2147,1450L2572,1450L2572,1479"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,476.36)">
          <path
            d="M3089,1566L3348,1566L3348,1481L3134,1481L3134,1510L3089,1510L3089,1566"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,505.76)">
          <path
            d="M4308,1333L4263,1333L4263,1305L3943,1305L3942,1497L4308,1497L4308,1333"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,496.16)">
          <path
            d="M4661,1385L4308,1385L4308,1497L4707,1497L4707,1413L4661,1413L4661,1385"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,496.04)">
          <path
            d="M4707,1414L4707,1498L5106,1498L5106,1397L5066,1397L5066,1385L4753,1386L4753,1414L4707,1414"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,496.16)">
          <path
            d="M5151,1413L5106,1413L5106,1497L5294,1497L5294,1385L5151,1385L5151,1413"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,496.64)">
          <path
            d="M5524,1493L5524,1465L5479,1465L5479,1385L5584,1385L5584,1402L5638,1402L5638,1493L5524,1493"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M4528,1068L4386,1068L4386,1305L4574,1305L4574,1097L4528,1097L4528,1068"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M4721,1097L4721,1068L4574,1068L4574,1305L4766,1305L4766,1097L4721,1097"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M4913,1097L4913,1068L4766,1068L4766,1305L4959,1305L4959,1097L4913,1097"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M4959,1305L5066,1305L5066,1294L5106,1294L5106,1097L5060,1097L5060,1068L4959,1068L4959,1305"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M5325,1097L5325,1068L5106,1068L5103,1305L5371,1305L5371,1097L5325,1097"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M5521,1097L5521,1068L5371,1068L5371,1305L5567,1305L5567,1097L5521,1097"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,537.08)">
          <path
            d="M5567,1265L5567,1305L5882,1305L5882,1292L5895,1292L5895,1236L5613,1236L5613,1265L5567,1265"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,470.84)">
          <path
            d="M863,1614L918,1614L918,1450L795,1450L795,1643L863,1643L863,1614"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,470.84)">
          <path
            d="M749,1614L795,1614L795,1450L673,1450L673,1643L749,1643L749,1614"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,429.56)">
          <path
            d="M702,1643L702,1689L673,1689L673,1794L855,1794L855,1643L702,1643"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,396.8)">
          <path
            d="M418,1794L418,1840L389,1840L389,1916L855,1916L855,1794L415,1794"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,362.24)">
          <path
            d="M418,1916L418,1962L389,1962L389,2082L855,2082L855,1916L415,1916"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g id="FF01" transform="matrix(0.12,0,0,0.12,0,70.4)">
          <path
            d="M1314,2781L1114,2773L708,2757L318,3147L318,3449L375,3449L375,3422L469,3422L469,3448L598,3448L598,3460L620,3460L620,3529L609,3529L609,3569L598,3569L598,3673L1120,3673L1120,3643L1169,3643L1169,3657L1187,3657L1654,3566L1652,3552L1652,3443L1629,3443L1629,3420L1652,3420L1652,3177L1325,3177L1325,3147L1392,3147L1392,2787L1314,2783L1314,2781"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-368.2)">
          <path
            d="M4840,5247L5114,5247L5114,5201L5127,5201L5127,5247L5208,5247L5208,4838L4840,4838L4840,4985L4858,4985L4858,5003L4840,5003L4840,5247"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,470.84)">
          <path
            d="M1229,1478L1229,1450L918,1450L918,1643L1229,1643L1229,1518L1195,1518L1195,1478L1229,1478"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,480.08)">
          <path
            d="M3089,1479L3089,1450L2663,1450L2663,1479L2618,1479L2618,1566L2888,1566L2888,1541L3049,1541L3049,1530L3089,1530L3089,1479"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-172)">
          <path
            d="M7204,4328L7207,4333L7454,4454L7455,4457L7669,4243L7613,4188L7687,4115L7540,3993L7479,4053L7204,4328"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.11" />
      <g id="_1A_Leaseline11">
        <g transform="matrix(0.12,0,0,0.12,0,528.08)">
          <path
            d="M8752,1315L8720,1347L8738,1365L8646,1457L8472,1283L8473,1281L8596,1159L8752,1315"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-305.8)">
          <path
            d="M7020,4829L7052,4861L7167,4746L7107,4704L6952,4799L7000,4849L7020,4829"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-118.96)">
          <path
            d="M6672,3768L6667,3767L6804,4125L6807,4128L6909,4191L6910,4193L6911,4194L6940,4241L6970,4222L7005,4216L7112,4109L7096,4101L7104,4092L7039,4057L6920,3799L6672,3768"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,210.56)">
          <path
            d="M5974,2428L5974,2493L5903,2493L5903,2811L5894,2846L6154,2909L6162,2878L6162,2353L6003,2353L6003,2428L5974,2428"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M2183,2224L2202,2224L2202,2212L2242,2212L2242,2197L2316,2197L2316,2224L2449,2224L2449,1643L2183,1643L2183,2224"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.12" />
      <g id="_1A_Leaseline12">
        <g transform="matrix(0,-0.12,-0.12,0,257.7,814.58)">
          <path
            d="M765.5,824.5L1153.5,824.5L1153.5,1551.5L765.5,1551.5L765.5,824.5"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,184.216,20.2235)">
          <path
            d="M8939.25,1438.06L9128.75,1438.06L9128.75,1703.94L8939.25,1703.94L8939.25,1438.06"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-251.2)">
          <path
            d="M6736,4706L6737,4695L6752,4680L6765,4693L6930,4528L6906,4504L6928,4482L6952,4506L6983,4475L6912,4404L6872,4444"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-19.96)">
          <path
            d="M3849,3683L4489,3683L4489,3500L3847,3500L3847,3520L3861,3520L3861,3561L3854,3561L3854,3607L3849,3607L3849,3683"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,32.72)">
          <path
            d="M4237,3500L4237,3244L4478,3244L4478,3261L4489,3261L4489,3500L4237,3500"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-338.08)">
          <path
            d="M6608,4695L6512,4607L6243,4876L6243,5035L6203,5075L6355,5227L6747,4834L6729,4726L6709,4706L6650,4765L6592,4711L6608,4695"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-436.36)">
          <path
            d="M6243,5420L6302,5420L6301,5419L6383,5337L6351,5304L6371,5284L6319,5233L6243,5233L6243,5420"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-413.32)">
          <path
            d="M6410,5336L6492,5254L6448,5210L6468,5189L6403,5125L6301,5227L6410,5336"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-380.92)">
          <path
            d="M6243,5233L6410,5066L6302,4958L6272,4958L6272,5004L6243,5004L6243,5233"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,377.96)">
          <path
            d="M1844,1688L1844,1674L1846,1674L1846,1643L1385,1643L1386,2224L1569,2224L1569,2201L1735,2201L1735,2224L1844,2224L1844,1728L1832,1728L1832,1688L1844,1688"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,497.48)">
          <path
            d="M3466,1334L3466,1305L3425,1305L3425,1566L3512,1566L3512,1334L3466,1334"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,574.64)">
          <path
            d="M3787,1010L3787,993L3320,993L3320,1112L3250,1112L3250,1235L4321,1235L4321,993L3986,993L3986,1004L3945,1004L3945,993L3811,993L3811,1010L3787,1010"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        {renderUnitWithTooltip(
          'FF-03',
          <g id="FF-03" transform="matrix(0.12,0,0,0.12,0,60.8)">
            <path
              d="M1930,2984L1930,2972L1929,2972L1838,2882L1643,2874L1643,2877L1392,2867L1392,3227L1542,3227L1542,3257L1652,3257L1652,3500L1675,3500L1675,3523L1652,3523L1652,3635L1669,3632L1671,3643L2003,3578L1966,3279L1952,3281L1935,3281L1935,3251L1962,3251L1930,2984"
              style={{
                fill: isHighlighted('FF-03') ? 'rgb(255, 200, 0)' : 'white',
                fillRule: 'nonzero',
                stroke: isHighlighted('FF-03') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
                strokeWidth: isHighlighted('FF-03') ? 9 : 7,
                ...getHighlightStyles('FF-03'),
              }}
            />
          </g>
        )}
        <g transform="matrix(0.12,0,0,0.12,0,471.32)">
          <path
            d="M6965,1696L7231,1696L7231,1452L7215,1413L7154,1437L6973,1393L6965,1427L6965,1696"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,462.8)">
          <path
            d="M6739,1613L6739,1636L6757,1636L6757,1524L6723,1524L6723,1613L6739,1613"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.13" />
      <g id="_1A_Leaseline13">
        <g transform="matrix(0.12,0,0,0.12,0,-265.24)">
          <path
            d="M4323,4527L4323,4700L4799,4700L4588,4527L4323,4527"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-265.24)">
          <path
            d="M3297,4700L3764,4700L3764,4527L3497,4527L3297,4700"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,479.6)">
          <path
            d="M1297,1570L1336,1570L1336,1545L1372,1545L1372,1570L1537,1570L1537,1557L1577,1558L1577,1570L1827,1570L1827,1452L1377,1450L1377,1478L1337,1478L1337,1450L1297,1450L1297,1570"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,271.52)">
          <path
            d="M8454,2246L8478,2256L8722,2501L8819,2404L9180,2766L9194,2780L9146,2828L9200,2883L9335,3018L9654,2699L8697,1736L8645,1852L8646,1852L8629,1889L8616,1883L8454,2246"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M6090,1279L6175,1279L6175,1068L5973,1068L5973,1305L6090,1305L6090,1279"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M6175,1294L6215,1294L6215,1305L6256,1305L6257,1277L6303,1277L6303,1068L6175,1068L6175,1294L6212,1294"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,557.24)">
          <path
            d="M6303,1305L6379,1305L6380,1277L6434,1277L6434,1068L6303,1068L6303,1305L6334,1305"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-166.24)">
          <path
            d="M910,4114L1122,4114L1122,4097L1139,4097L1139,4076L1122,4076L1122,4028L1150,4028L1150,4004L1225,4004L1225,3977L1377,3977L1377,4161L1452,4161L1691,4235L1679,4273L1693,4277L1648,4425L975,4425L772,4172L845,3978L855,3978L855,4096L910,4096L910,4114"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,321.06,877.94)">
          <path
            d="M1293.5,1023.5L1681.5,1023.5L1681.5,1352.5L1293.5,1352.5L1293.5,1023.5"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,356.94,913.82)">
          <path
            d="M1592.5,1053.5L1980.5,1053.5L1980.5,1322.5L1592.5,1322.5L1592.5,1053.5"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,398.88,955.76)">
          <path
            d="M1942,973L2330,973L2330,1403L1942,1403L1942,973"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,11.36)">
          <path
            d="M3254,3409L3254,3402L3235,3383L3379,3238L3511,3238L3511,3684L3076,3684L3005,3613L3224,3394L3224,3428L3266,3428L3266,3409L3254,3409"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-437.08)">
          <path
            d="M3511,5821L3511,5580L3526,5580L3526,5563L3511,5563L3511,5270L3317,5270L3317,4878L3329,4878L3329,4838L3490,4838L3490,4860L3583,4860L3583,4839L3777,4838L3777,5821L3511,5821"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.14" />
      <g id="_1A_Leaseline14">
        <g transform="matrix(0.12,0,0,0.12,0,54.32)">
          <path
            d="M5974,3463L5974,3469L6234,3208L6117,3095L5974,3238L5904,3238L5903,3463L5974,3463"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,127.28)">
          <path
            d="M6003,3047L6462,3047L6462,2909L6163,2909L6105,2966L6003,2966L6003,3047"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,87.68)">
          <path
            d="M6163,3239L6462,3239L6462,3152L6354,3047L6163,3239"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,433.52)">
          <path
            d="M7969,1806L7969,2069L8028,2069L8028,2058L8076,2058L8076,2069L8182,2069L8182,2056L8202,2056L8202,2069L8268,2069L8267,2042L8336,2042L8336,2069L8474,2069L8724,1818L8486,1582L8477,1591L8443,1557L8383,1617L8320,1553L8370,1503L8341,1473L8349,1466L8248,1364L8250,1362L8223,1335L7949,1441L7969,1494L7969,1806"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,254.48)">
          <path
            d="M3866,2377L3866,2519L4238,2519L4330,2377L3866,2377L3866,2392"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,495.44)">
          <path
            d="M6434,1107L6442,1109L6452,1067L6973,1193L6965,1226L6965,1495L7231,1495L7231,1821L7118,1821L7118,1798L7042,1798L7042,1803L7008,1803L7008,1821L6434,1821L6434,1259L6452,1259L6452,1229L6434,1229L6434,1107"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-29.68)">
          <path
            d="M6940,3497L7001,3594L7098,3633L7258,3885L7279,3907L7371,3815L7285,3446L7120,3357L7005,3472L6970,3478L6940,3497"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-20.08)">
          <path
            d="M5175,3683L5560,3683L5560,3624L5556,3624L5556,3578L5560,3578L5560,3557L5548,3557L5548,3501L5175,3501L5175,3683"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,23.6)">
          <path
            d="M4926,3643L4940,3643L4940,3683L5152,3683L5152,3625L5175,3625L5175,3548L5153,3548L5153,3319L5175,3319L5175,3137L4926,3137L4926,3643"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-205.24)">
          <path
            d="M7071,4358L7082,4360L7205,4605L7479,4330L7424,4277L7440,4261L7299,4122L7071,4358"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-250)">
          <path
            d="M6856,4709L6858,4687L7176,4369L7248,4441L7232,4457L7285,4509L7075,4728L7071,4731L6856,4709"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,501.8)">
          <path
            d="M7453,1068L7458,1082L7495,1067L7497,1070L7497,1745L7422,1745L7422,1767L7231,1768L7231,1199L7216,1159L7453,1068"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,478.28)">
          <path
            d="M7497,1941L7497,1963L7534,1963L7534,1941L7608,1941L7608,1963L7884,1963L7884,1923L7895,1923L7895,1696L7969,1696L7969,1121L7949,1068L7672,1174L7667,1161L7517,1219L7529,1251L7495,1263L7497,1266L7497,1941"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-436.96)">
          <path
            d="M3866,4838L3866,4859L3777,4859L3777,5820L4038,5820L4038,5495L4009,5495L4009,5481L4038,5481L4038,5289L4031,5289L4031,5214L4043,5214L4043,5022L4041,5022L4041,5004L4237,5004L4237,4939L3866,4838"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-391.84)">
          <path
            d="M4038,5444L4038,4913L4031,4913L4031,4838L4308,4838L4308,5434L4260,5434L4260,5444L4038,5444"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,449.12)">
          <path
            d="M6434,1505L6437,1494L6426,1491L6432,1463L6410,1458L6413,1444L6165,1385L6159,1407L6159,1429L6162,1429L6162,1868L6252,1868L6252,1889L6434,1889L6434,1645L6425,1645L6425,1615L6434,1615L6434,1505"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-104.92)">
          <path
            d="M7455,3898L7458,3901L7539,4207L7565,4181L7557,4173L7743,3989L7699,3945L7802,3841L7789,3804L7669,3684L7455,3898"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,135.68)">
          <path
            d="M7141,3063L7219,3063L7416,2891L7398,2823L7141,3048L7141,3063"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,91.88)">
          <path
            d="M7307,3098L7254,3045L6893,3076L6803,3166L6843,3206L6918,3131L7307,3098"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,349.28)">
          <path
            d="M8900,2426L8977,2349L8969,2341L8997,2313L8979,2295L8991,2282L9017,2308L9075,2249L9040,2214L9111,2143L9133,2165L9180,2118L8819,1756L8722,1853L8478,1608L8454,1598L8285,1978L8312,2005L8314,2003L8646,2335L8664,2317L8713,2365L8695,2383L8819,2508L8855,2471L8824,2440L8868,2395L8900,2426"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-489.28)">
          <path
            d="M5637,5612L5637,5430L5875,5430L5875,5330L5904,5330L5904,5247L4807,5363L4810,5722L4840,5722L4840,5847L5208,5847L5208,5612L5535,5612L5536,5635L5570,5635L5570,5612L5637,5612"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,497.84)">
          <path
            d="M8596,1411L8770,1585L8784,1571L8766,1552L8798,1520L8817,1538L8897,1457L8857,1417L8844,1430L8814,1400L8827,1387L8723,1283L8596,1411"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline15">
        <g transform="matrix(0.12,0,0,0.12,0,4.28)">
          <path
            d="M5904,3627L5922,3627L5922,3655L5974,3655L6117,3512L5926,3326L5804,3448L5804,3572L5904,3572L5904,3627"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,7.28)">
          <path
            d="M5637,3683L5804,3683L5804,3423L5926,3301L5898,3273L5651,3273L5651,3303L5637,3303L5637,3350L5640,3350L5640,3397L5637,3397L5637,3683"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.15" />
      <g id="_1A_Leaseline16">
        <g transform="matrix(0.12,0,0,0.12,0,441.8)">
          <path
            d="M5637,1950L5651,1950L5651,1929L5714,1929L5714,1950L6090,1950L6090,1929L6162,1929L6162,1490L6159,1490L6159,1468L6165,1446L5912,1385L5902,1419L5903,1781L5638,1781L5638,1950"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,81.44)">
          <path
            d="M6354,3099L6267,3014L6249,3032L6233,3017L6243,3007L6226,2990L5974,3243L5974,3285L6003,3285L6003,3348L6105,3348L6354,3099"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.027354,-0.116841,-0.116841,-0.027354,1059.83,1082.17)">
          <path
            d="M5590.56,4286.14L5897.65,4286.14L5749.48,4919.02L5590.77,4881.87L5590.56,4286.14"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.16" />
      <g id="_1A_Leaseline17">
        <g transform="matrix(0.12,0,0,0.12,0,-286.48)">
          <path
            d="M6383,4825L6538,4979L6736,5000L6737,4989L6752,4974L6765,4987L6930,4822L6906,4798L6928,4776L6952,4800L6983,4769L6912,4698L6872,4738L6767,4633L6820,4581L6773,4561L6747,4404L6365,4787L6393,4815L6383,4825"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,189.32)">
          <path
            d="M5560,2546L5393,2546L5182,2757L5286,2878L5349,2893L5454,2711L5560,2711L5560,2546"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,214.76)">
          <path
            d="M5362,2684L5548,2728L5548,2685L5560,2685L5560,2657L5558,2657L5558,2610L5560,2610L5560,2499L5454,2499L5349,2681"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-102.28)">
          <path
            d="M2815,4004L2851,4041L2944,3948L2976,3948L2976,3828L2908,3828L2908,3912L2815,4004"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,397.16)">
          <path
            d="M5106,2141L5291,2141L5291,2119L5371,2119L5371,2070L5368,2070L5368,1785L5375,1785L5375,1668L5384,1630L5115,1566L5106,1608L5106,2141"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-415.6)">
          <path
            d="M5720,5466L5720,5642L6124,5642L6147,5665L6162,5650L6162,4908L6069,4815L5997,4815L5997,4838L5923,4838L5923,4852L5903,4852L5903,4934L5927,4934L5927,4963L5903,4963L5903,5299L5635,5299L5635,5466L5720,5466"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-98.8)">
          <path
            d="M1126,3977L1184,3977L1184,3931L1383,3931L1383,3863L1126,3863L1126,3977"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,240.68)">
          <path
            d="M1260,2658L1432,2658L1304,2353L1260,2397L1260,2658"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.17" />
      <g id="_1A_Leaseline18">
        <g transform="matrix(0,-0.12,-0.12,0,1054.68,789.44)">
          <path
            d="M4089,4496L4262,4496L4262,4731L4089,4731L4089,4496"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,1022.82,757.58)">
          <path
            d="M3823.5,4495.5L3996.5,4495.5L3996.5,4731.5L3823.5,4731.5L3823.5,4495.5"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.0646864,0.101073,0.101073,0.0646864,586.322,-140.554)">
          <path
            d="M4737.94,2627.41L4856.67,2627.41L4572.66,2926.48L4549.14,2825.95L4737.94,2627.41"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,214.76)">
          <path
            d="M5349,2681L5548,2728L5548,2685L5560,2685L5560,2657L5558,2657L5558,2610L5560,2610L5560,2499L5454,2499L5349,2681"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,413.6)">
          <path
            d="M5384,1493L5630,1552L5628,1563L5644,1567L5638,1592L5638,2077L5584,2077L5584,2044L5479,2044L5479,2055L5404,2055L5404,2077L5371,2077L5371,1933L5368,1933L5368,1648L5375,1648L5375,1531L5384,1493"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,985.02,1092.5)">
          <path
            d="M5071.5,2837.5L5224.5,2837.5L5224.5,3282.5L5071.5,3283.5L5071.5,2837.5"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,142.76)">
          <path
            d="M4926,2843L4926,2849L5171,3132L5179,3124L5190,3137L5393,2934L5537,2934L5537,2860L5560,2860L5560,2690L5371,2690L5371,2843L4926,2843"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-240.88)">
          <path
            d="M5933,4605L6413,4718L6427,4659L6013,4306L6003,4306L5933,4605"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.110297,0.0472703,0.0472703,-0.110297,-151.579,563.002)">
          <path
            d="M4972.98,4153.82L5087.21,4153.82L5091.42,4324.26L4977.7,4325.57L4972.98,4153.82"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,11.6)">
          <path
            d="M7803,3307L7823,3287L7706,3170L7588,3289L7586,3287L7559,3313L7675,3750L7905,3661L7831,3384L7855,3360L7803,3307"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,0.2)">
          <path
            d="M7831,3479L7918,3392L7984,3458L8182,3259L8229,3307L8187,3650L8171,3667L8161,3657L7905,3756L7831,3479"
            style={{
              fill: 'white',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_0_FOH-Corridor">
        <g transform="matrix(0.12,0,0,0.12,0,-155.56)">
          <path
            d="M1954,4462L2433,4517L2701,4249L2701,3888L2599,3796L2108,3796L1962,3942L1860,4279L1880,4285L1856,4353L1977,4391L1954,4462"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,219.44)">
          <path
            d="M1309,2519L1441,2836L2421,2836L2421,2608L2165,2352L1309,2519"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,254.6)">
          <path
            d="M2711,2395L2711,2501L2757,2501L2757,2539L3680,2539L3680,2356L2757,2356L2757,2395L2711,2395"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,241.64)">
          <path
            d="M4398,2702L4691,2752L5105,2715L5227,2638L4892,2251L4475,2332L4331,2556L4399,2702"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,324.32)">
          <path
            d="M5609,2103L5602,2133L5624,2138L5618,2166L6345,2340L6388,2161L5664,1974L5657,2002L5635,1996L5609,2103"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(-0.0280972,0.116664,0.116664,0.0280972,805.332,-254.164)">
          <path
            d="M6849.98,1747.35L7046.44,1747.35L7046.25,2145.37L6850.15,2075.51L6849.98,1747.35"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,214.04)">
          <path
            d="M8081,3050L7824,3147L7442,2765L7442,2425L7626,2241L8019,2086L8404,2378L8198,2840L8031,2902L8081,3050"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-191.2)">
          <path
            d="M3310,4096L3306,4514L4858,4510L5008,4188L4796,4096L3310,4096"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-92.8)">
          <path
            d="M6813,4483L7250,4446L7266,4432L7254,4420L7091,4165L6995,4126L6904,3980L6798,3914L6662,3558L5598,3307L5567,3440L5650,3460L5625,3568L5541,3549L5510,3681L6168,3838L6813,4483"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline19">
        <g transform="matrix(0,0.12,0.12,0,-159.24,-32.44)">
          <path
            d="M2714,4379L3246,4379L3246,4235L2714,4235L2714,4379"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,835.26,721.82)">
          <path
            d="M2919.5,3977.5L3039.5,3977.5L3039.5,3984.5L2919.5,3984.5L2919.5,3977.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,0.12,0.12,0,-207,-80.08)">
          <path
            d="M2848,4708L3111,4708L3111,4701L2848,4701L2848,4708"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,672.6,683.36)">
          <path
            d="M2079,3361L2204,3361L2204,3566L2079,3566L2079,3361"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,10.76)">
          <path
            d="M1948,3526L2039,3526L2039,3401L1932,3401L1936,3433L1948,3526"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,689.04,699.8)">
          <path
            d="M2216,3429L2341,3429L2341,3498L2216,3498L2216,3429"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,103.483,136.049)">
          <path
            d="M7458.96,1799.38L7569.27,1799.38L7642.81,1964.85L7459.67,1965.55L7458.96,1799.38"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.0848528,0.0848528,0.0848528,-0.0848528,89.2072,143.755)">
          <path
            d="M7292.62,1928.91L7497.68,1928.91L7498.38,2095.09L7293.32,2095.09L7292.62,1928.91"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.0843978,0.0853054,0.0853054,-0.0843978,77.2307,145.39)">
          <path
            d="M7210.48,2048.41L7342.71,2048.41L7342.53,2214.59L7208.89,2213.16L7210.48,2048.41"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-385.24)">
          <path
            d="M3317,5346L3334,5346L3334,5389L3511,5389L3511,4838L3317,4838L3317,5346"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.0853203,0.0843827,0.0843827,-0.0853203,-8.08742,99.7983)">
          <path
            d="M7375.29,3029.83L7503.28,3029.83L7624.99,3300.69L7521.38,3361.37L7375.29,3029.83"
            style={{
              fill: 'rgb(235,235,235)',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_1A_UNIT-NO.18" />
      <g id="_1A_Leaseline20">
        <g transform="matrix(0,-0.12,-0.12,0,1274.22,856.94)">
          <path
            d="M5136.5,5083.5L5606.5,5083.5L5606.5,5410.5L5136.5,5410.5L5136.5,5083.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,1272.42,932.18)">
          <path
            d="M5589.5,4968.5L5765.5,4968.5L5765.5,4883.5L5589.5,4883.5L5589.5,4968.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,1343.1,883.7)">
          <path
            d="M5528.5,5555.5L6011.5,5555.5L6011.5,5289.5L5528.5,5289.5L5528.5,5555.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,1041,1086.44)">
          <path
            d="M5174,3115L5538,3115L5538,3523L5174,3523L5174,3115"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,1060.44,1166.36)">
          <path
            d="M5564,3200L5976,3200L5976,2934L5564,2934L5564,3200"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,883.14,929.18)">
          <path
            d="M3859.5,3122.5L4226.5,3122.5L4226.5,3510.5L3859.5,3510.5L3859.5,3122.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,813.3,903.5)">
          <path
            d="M3409.5,3266.5L3881.5,3266.5L3881.5,2998.5L3408.5,2998.5L3409.5,3266.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,1054.14,534.98)">
          <path
            d="M2887.5,5534.5L3338.5,5534.5L3338.5,5808.5L2887.5,5808.5L2887.5,5534.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,0.12,0.12,0,-284.88,455.12)">
          <path
            d="M242,2906L607,2906L608,2692L243,2692L242,2906"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,233.82,717.86)">
          <path
            d="M228.5,1352.5L685.5,1352.5L685.5,1630.5L228.5,1630.5L228.5,1352.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,478.86,1035.62)">
          <path
            d="M2606.5,1636.5L2997.5,1636.5L2997.5,740.5L2606.5,740.5L2606.5,1636.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,570.32)">
          <path
            d="M7958,995L8444,995L8662,1214L8599,1269L7958,1269L7958,995"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.0854611,-0.0842402,-0.0842402,-0.0854611,465.171,1553.67)">
          <path
            d="M9072.82,1628L9269.4,1628L9268.18,1896L9070.9,1895.28L9072.82,1628"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-73.84)">
          <path
            d="M7730,3832L7875,3977L8009,3844L7819,3655L7685,3787L7730,3832"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,642.42,436.82)">
          <path
            d="M929.5,4231.5L1047.5,4231.5L1047.5,4498.5L929.5,4498.5L929.5,4231.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.083872,0.0858225,0.0858225,-0.083872,-216.118,468.59)">
          <path
            d="M2734.18,3585.04L2857.23,3585.04L2854.67,3807.06L2732.38,3803.53L2734.18,3585.04"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-198.64)">
          <path
            d="M5324,4533L5261,4368L5447,4139"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,70.52)">
        <g id="_0_FOH-Corridor1">
          <path
            d="M4617,3403L4652,3403L4652,3447L4762,3447L4762,3403L4797,3403L4797,3072L4707,2982L4617,3072L4617,3403"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'black',
              strokeWidth: 6,
            }}
          />
        </g>
      </g>
      <g id="_1A_Leaseline21">
        <g transform="matrix(0,-0.12,-0.12,0,1093.38,1363.22)">
          <path
            d="M6664.5,2440.5L6790.5,2440.5L6790.5,2327.5L6664.5,2327.5L6664.5,2440.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,15.32)">
          <path
            d="M6773,2046L6952,2123L7107,2028L7380,2221L7540,2432L7540,2433L7748,2604L7904,2848L8229,3181L8187,3524L8650,3975L8697,3871L9654,4834L8662,5839L8655,5845L8628,5869L8599,5895L596,5897L596,5626L318,5626L318,3606L708,3216L1114,3232L1113,2912L975,2912L772,2659L1086,1832L1748,1324L2152,1223L2260,1540L2395,1489L2552,1489L2534,992L3881,992L4604,1191L4604,1517L4810,1517L4807,1158L5982,1034L6729,1781L6773,2046"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0,-0.12,-0.12,0,822.18,1404.62)">
          <path
            d="M5681.5,1218.5L5858.5,1218.5L5858.5,944.5L5681.5,944.5L5681.5,1218.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.0839736,-0.085723,-0.085723,0.0839736,1780.15,520.333)">
          <path
            d="M6819.7,4457.5L6888.3,4457.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-42.88)">
          <path
            d="M7918,3751L8046,3623L8112,3689"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.0840086,-0.0856887,-0.0856887,0.0840086,1864.15,740.708)">
          <path
            d="M7554.29,3684.5L7625.71,3684.5"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,-23.44)">
          <path
            d="M5560,3606L5637,3606"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,225.2)">
          <path
            d="M5560,2570L5637,2570"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(0.12,0,0,0.12,0,183.44)">
          <path
            d="M3771,2744L3848,2744"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.12,0,0,0.12,915.24,-27.28)">
          <path
            d="M3773,3622L3854,3622"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.12,0,0,0.12,787.56,-336.16)">
          <path
            d="M3246,4909L3317,4909"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.12,0,0,0.12,1488.6,-336.16)">
          <path
            d="M6162,4909L6243,4909"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.12,0,0,0.12,618.48,-329.44)">
          <path
            d="M2537,4881L2617,4881"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
        <g transform="matrix(-0.12,0,0,0.12,450.6,415.52)">
          <path
            d="M1844,1777L1911,1777"
            style={{
              fill: 'none',
              fillRule: 'nonzero',
              stroke: 'rgb(76,76,76)',
              strokeWidth: 7,
            }}
          />
        </g>
      </g>
      <g id="_0_FOH-Corridor2" />
      <g id="_1A_UNIT-NO.19" />
      <g id="_1A_UNIT-NO.20" />
      <g id="unit_names">
        <g transform="matrix(7.18284,0,0,7.18284,317.605,607.76)" />
        <text
          x="300.84px"
          y="607.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF87'}
        </text>
        <g>
          <text
            x="333.6px"
            y="608.12px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF86'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,379.903,607.4)" />
          <text
            x="363.139px"
            y="607.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF85'}
          </text>
        </g>
        <g transform="matrix(7.18284,0,0,7.18284,413.725,607.64)" />
        <text
          x="396.96px"
          y="607.64px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF84'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,451.525,632.24)" />
        <text
          x="434.76px"
          y="632.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF83'}
        </text>
        <g>
          <text
            x="587.16px"
            y="622.28px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF81A'}
          </text>
          <text
            x="617.66px"
            y="622.64px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF80A'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,668.024,622.52)" />
          <text
            x="651.26px"
            y="622.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF80'}
          </text>
        </g>
        <g transform="matrix(7.18284,0,0,7.18284,703.672,632.84)" />
        <text
          x="681.72px"
          y="632.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF78A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,764.365,651.56)" />
        <text
          x="747.6px"
          y="651.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF77'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,933.685,656.72)" />
        <text
          x="916.92px"
          y="656.72px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF72'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,996.325,639.8)" />
        <text
          x="979.56px"
          y="639.8px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF71'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,1052.96,593.96)" />
        <text
          x="1036.2px"
          y="593.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF70'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,1098.8,557.96)" />
        <text
          x="1082.04px"
          y="557.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF69'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,507.925,494.84)" />
        <text
          x="491.16px"
          y="494.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF18'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,531.445,435.08)" />
        <text
          x="514.68px"
          y="435.08px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF17'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,509.245,410.84)" />
        <text
          x="492.48px"
          y="410.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF14'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,445.165,511.28)" />
        <text
          x="428.4px"
          y="511.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF21'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,413.245,481.4)" />
        <text
          x="396.48px"
          y="481.4px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF22'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,383.2,501.68)" />
        <text
          x="364.44px"
          y="501.68px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 09'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,349.645,487.4)" />
        <text
          x="332.88px"
          y="487.4px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF10'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,313.67,437.72)" />
        <text
          x="296.16px"
          y="437.72px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 05'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,368.63,402.68)" />
        <text
          x="351.12px"
          y="402.68px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 05'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,410.869,431.12)" />
        <text
          x="393.36px"
          y="431.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 11'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,444.59,417.8)" />
        <text
          x="427.08px"
          y="417.8px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 13'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,751.6,459.92)" />
        <text
          x="732.84px"
          y="459.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 55'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,770.107,503.12)" />
        <text
          x="746.16px"
          y="503.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 56A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,733.36,522.44)" />
        <text
          x="714.6px"
          y="522.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 58'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,701.44,521.12)" />
        <text
          x="682.68px"
          y="521.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 59'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,647.415,509.84)" />
        <text
          x="638.64px"
          y="509.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,637.6,491.24)" />
        <text
          x="618.84px"
          y="491.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 62'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,833.32,359.12)" />
        <text
          x="814.56px"
          y="359.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 50'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,872.8,400.16)" />
        <text
          x="854.04px"
          y="400.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 48'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,508.885,223.52)" />
        <text
          x="492.12px"
          y="223.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF29'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,438.085,179)" />
        <text
          x="421.32px"
          y="179px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF27'}
        </text>
        <g>
          <text
            x="340.68px"
            y="219.08px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF26'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,263.752,224.6)" />
          <text
            x="241.8px"
            y="224.6px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF25D'}
          </text>
        </g>
        <g transform="matrix(7.18284,0,0,7.18284,203.152,253.76)" />
        <text
          x="181.2px"
          y="253.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF25C'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,175.432,293.96)" />
        <text
          x="153.48px"
          y="293.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF25B'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,155.512,344.6)" />
        <text
          x="133.56px"
          y="344.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF25A'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,220.67,446.48)" />
        <text
          x="203.16px"
          y="446.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 03'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,540.565,201.92)" />
        <text
          x="523.8px"
          y="201.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF32'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,572.485,226.16)" />
        <text
          x="555.72px"
          y="226.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF33'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,732.88,449.24)" />
        <text
          x="714.12px"
          y="449.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 54'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,865.867,477.56)" />
        <text
          x="841.92px"
          y="477.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 66A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,846.52,554.12)" />
        <text
          x="827.76px"
          y="554.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 67'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,604.575,228.08)" />
        <text
          x="595.8px"
          y="228.08px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,254.725,607.52)" />
        <text
          x="237.96px"
          y="607.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF89'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,768.174,472.4)" />
        <text
          x="754.997px"
          y="472.4px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'55A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,485.272,495.08)" />
        <text
          x="463.32px"
          y="495.08px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF18A'}
        </text>
        <g>
          <text
            x="405.142px"
            y="217.76px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,416.137,226.4)" />
          <text
            x="402.96px"
            y="226.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'27A'}
          </text>
        </g>
        <g transform="matrix(7.18284,0,0,7.18284,613.165,430.16)" />
        <text
          x="596.4px"
          y="430.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF63'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,837.52,517.04)" />
        <text
          x="818.76px"
          y="517.04px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 66'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,830.574,498.2)" />
        <text
          x="817.397px"
          y="498.2px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'66B'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,824.972,491.84)" />
        <text
          x="816.197px"
          y="491.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g>
          <text
            x="554.28px"
            y="622.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF81B'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,543.832,622.76)" />
          <text
            x="521.88px"
            y="622.76px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF81C'}
          </text>
        </g>
        <g transform="matrix(6.70404,0,0,6.70404,112.591,529.28)" />
        <text
          x="90.24px"
          y="529.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 01A'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,160.351,613.76)" />
        <text
          x="138px"
          y="613.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 01C'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,204.151,607.88)" />
        <text
          x="181.8px"
          y="607.88px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 01D'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,128.75,453.92)" />
        <text
          x="111.24px"
          y="453.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 01'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,535.912,472.64)" />
        <text
          x="513.96px"
          y="472.64px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF18B'}
        </text>
        <g>
          <text
            x="655.56px"
            y="521.36px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,664.657,528.2)" />
          <text
            x="651.48px"
            y="528.2px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'60A'}
          </text>
        </g>
        <g transform="matrix(7.18284,0,0,7.18284,608.017,237.56)" />
        <text
          x="594.84px"
          y="237.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'34A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,652.655,250.16)" />
        <text
          x="629.64px"
          y="250.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
          <tspan x="639.478px " y="250.16px ">
            {'3'}
          </tspan>
          {'4C'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,731.485,650.48)" />
        <text
          x="714.72px"
          y="650.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF78'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,765.88,536)" />
        <text
          x="747.12px"
          y="536px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 56'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,765.812,466.64)" />
        <text
          x="757.037px"
          y="466.64px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,749.574,491.48)" />
        <text
          x="736.397px"
          y="491.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'55B'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,745.652,484.76)" />
        <text
          x="736.877px"
          y="484.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,860.125,657.2)" />
        <text
          x="843.36px"
          y="657.2px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF75'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,892.405,673.04)" />
        <text
          x="875.64px"
          y="673.04px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF73'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,286.525,607.76)" />
        <text
          x="269.76px"
          y="607.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF88'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,817.405,673.88)" />
        <text
          x="800.64px"
          y="673.88px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF76'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,653.752,410)" />
        <text
          x="631.8px"
          y="410px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF64B'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,692.617,421.52)" />
        <text
          x="679.44px"
          y="421.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'53B'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,691.575,413.6)" />
        <text
          x="682.8px"
          y="413.6px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,724.627,424.76)" />
        <text
          x="700.68px"
          y="424.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 53A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,655.466,509.96)" />
        <text
          x="647.477px"
          y="509.96px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'60'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,630.907,474.2)" />
        <text
          x="606.96px"
          y="474.2px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF 62A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,446.375,286.4)" />
        <text
          x="417.24px"
          y="286.4px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FFR 02A'}
        </text>
        <g transform="matrix(6.70404,0,0,6.70404,112.591,570.68)" />
        <text
          x="90.24px"
          y="570.68px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.704px',
          }}
        >
          {'FF 01B'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,515.024,369.44)" />
        <text
          x="490.68px"
          y="369.44px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FFR-03'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,682.184,367.76)" />
        <text
          x="657.84px"
          y="367.76px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FFR-04'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,697.784,288.92)" />
        <text
          x="673.44px"
          y="288.92px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FFR-01'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,748.691,305.36)" />
        <text
          x="719.16px"
          y="305.36px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FFR-01A'}
        </text>
        <g>
          <text
            x="454.08px"
            y="286.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FFR 02B'}
          </text>
          <text
            x="486.806px"
            y="286.52px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FFR 02C'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,548.573,286.4)" />
          <text
            x="524.626px"
            y="286.4px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FFR 02'}
          </text>
        </g>
        <g transform="matrix(7.18284,0,0,7.18284,490.057,612.56)" />
        <text
          x="476.88px"
          y="612.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'82A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,487.575,605.36)" />
        <text
          x="478.8px"
          y="605.36px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,509.666,612.56)" />
        <text
          x="501.677px"
          y="612.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'82'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,510.135,605.36)" />
        <text
          x="501.36px"
          y="605.36px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,475.645,203.84)" />
        <text
          x="458.88px"
          y="203.84px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF28'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,645.925,172.28)" />
        <text
          x="629.16px"
          y="172.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF35'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,721.405,233.36)" />
        <text
          x="704.64px"
          y="233.36px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF36'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,781.645,251.72)" />
        <text
          x="764.88px"
          y="251.72px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF37'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,808.165,287.36)" />
        <text
          x="791.4px"
          y="287.36px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF38'}
        </text>
        <g>
          <text
            x="842.04px"
            y="302.48px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF40'}
          </text>
          <g transform="matrix(7.18284,0,0,7.18284,882.445,317.723)" />
          <text
            x="865.68px"
            y="317.723px"
            style={{
              fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
              fontWeight: 700,
              fontSize: '7.183px',
            }}
          >
            {'FF41'}
          </text>
        </g>
        <g transform="matrix(7.18284,0,0,7.18284,903.925,341.48)" />
        <text
          x="887.16px"
          y="341.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF42'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,920.605,369.08)" />
        <text
          x="903.84px"
          y="369.08px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF43'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,938.992,432.32)" />
        <text
          x="917.04px"
          y="432.32px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF47A'}
        </text>
        <g transform="matrix(7.18284,0,0,7.18284,968.125,428.12)" />
        <text
          x="951.36px"
          y="428.12px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '7.183px',
          }}
        >
          {'FF47'}
        </text>
      </g>
    </svg>
  );
};

export default FirstFloor;
