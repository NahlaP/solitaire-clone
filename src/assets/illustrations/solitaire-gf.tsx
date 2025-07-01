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

interface GroundFloorProps {
  highlightedUnit?: string | null;
  unitData?: Record<string, UnitData>;
}

const GroundFloor: React.FC<GroundFloorProps> = ({ highlightedUnit, unitData = {} }) => {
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
    // Clone the child element and add onClick handler
    const childElement = React.cloneElement(children as React.ReactElement, {
      onClick: () => handleUnitClick(unitId),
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
    <g id="front_of_house">
      <g id="front_of_house_bottom" transform="matrix(0.12,0,0,0.12,0,1.04)">
        <path
          d="M2058,2288L1947,2443L2044,2540L1996,2696L1995,2712L1918,2965L1102,2965L845,3258L1138,3270L1138,3303L1205,3303L1205,3273L1943,3302L2044,3394L2408,3394L2408,3295L2731,3295L2906,3120L3062,2972L3820,2972L3820,3029L3824,3029L3824,3083L3898,3083L3898,3017L3893,3017L3893,2971L4453,2971L4607,3154L4605,3283L4857,3283L4858,3276L4858,3155L5095,2867L5564,2979L5561,3094L5627,3094L5627,3078L5641,3078L5647,3049L5647,3039L5631,3039L5631,2995L6094,3107L6453,3465L7235,4248L7258,4604L7238,4624L7249,4645L7612,5007L7649,5010L8151,4816L8201,4866L8198,4869L8300,4972L8362,5034L8395,5066L8456,5005L8265,4814L8251,4805L8207,4763L8397,4338L8272,4282L8388,4024L8552,3991L8052,3578L7679,3722L7303,3478L7254,3426L7176,3207L7174,3205L7152,3175L6935,3053L6932,3054L6816,2805L6683,2725L6633,2536L6313,2511L5631,2347L5631,2312L5634,2312L5634,2274L5645,2274L5645,2235L5635,2235L5635,2126L5630,2126L5630,1957L5612,1957L5612,1942L5545,1942L5545,2263L5549,2263L5549,2328L4829,2155L4635,2140L4460,2314L2937,2314L2937,2395L2810,2395L2810,2367L2780,2367L2780,2317L2654,2187L2654,2031L2528,2145L2528,2282L2358,2333L2276,2221L2058,2288"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="front_of_house_top" transform="matrix(0.12,0,0,0.12,0,195.2)">
        <path
          d="M1028,3043L1028,3049L3313,3049L3313,3121L3390,3121L3390,3082L3386,3082L3386,3049L3570,3049L4325,3176L4364,3177L5063,3114L6771,3524L7108,3605L7436,3479L7433,3458L7125,3151L7088,3154L6618,3042L6618,2831L6613,2831L6613,2817L6529,2817L6533,3020L5278,2719L4862,2237L4862,1785L4603,1785L4603,2182L4325,2615L3895,2615L3895,2583L3909,2583L3909,2543L3828,2543L3828,2616L2540,2616L2410,2487L2410,2049L2408,2049L2408,2024L2424,2024L2424,1996L2408,1996L2408,1912L2063,1912L2063,1938L2066,1938L2069,2070L2106,2361L1029,2571L1028,3043"
          style={{
            fill: 'rgb(235,235,235)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
    <g id="_1A_Leaseline">
      <g transform="matrix(0.12,0,0,0.12,0,210.92)">
        <path
          d="M4675,2397L4412,2806L4462,2883L5040,2755L5040,2691L4767,2376L4675,2397"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0506745,0.108775,0.108775,-0.0506745,32.9029,-188.466)">
        <path
          d="M6736.65,4078.5L7011.35,4078.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-250.24)">
        <path
          d="M6816,4899L7326,4389L7063,4203L6914,4294L6787,4475L6633,4630L6683,4819"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.0348946,0.114814,0.114814,0.0348946,-202.099,-15.2353)">
        <path
          d="M1645.59,4196L1965.41,4196"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.114826,0.0348578,0.0348578,-0.114826,-142.42,755.877)">
        <path
          d="M1794.74,4356.5L1853.26,4356.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.116881,-0.0271816,-0.0271816,-0.116881,157.575,879.383)">
        <path
          d="M1991.91,5581.4L2036.06,5581.4L2036.31,5551.57L1992.91,5550.37L1991.91,5581.4"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,1232.04,-333.88)">
        <path
          d="M5127,4926L5140,4926L5140,4873L5127,4873L5127,4926"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,0.12,0.12,0,28.08,-361.96)">
        <path
          d="M5107,4906L5160,4906L5160,4893L5107,4893L5107,4906"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-173.32)">
        <path
          d="M7120,3954L6816,4258L6932,4507"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.0725163,-0.0956106,-0.0956106,0.0725163,1866.2,662.545)">
        <path
          d="M7274.6,4609.5L7534.4,4609.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-289.12)">
        <path
          d="M7329,4713L7328,4711L7326,4710L7324,4711L7323,4713L7324,4715L7326,4716L7328,4715L7329,4713Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(-0.0848528,0.0848528,0.0848528,0.0848528,1088.48,-715.263)">
        <path
          d="M7077.34,4610L7368.66,4610"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.0927514,-0.0761392,-0.0761392,0.0927514,1950.2,478.296)">
        <path
          d="M7453.48,4423.5L7713.53,4423.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-250.24)">
        <path
          d="M7063,4203L6914,4294L6787,4475L6633,4630L6683,4819L6816,4899L7326,4389L7063,4203"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,0.12,0.12,0,-153.3,195.5)">
        <path
          d="M2054.5,3332.5L2055.5,3332.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-328)">
        <path
          d="M5873,4632L5873,4628L5806,4628L5806,4605L5635,4605L5635,4601L5612,4601L5612,4639L5618,4639L5618,4684L5612,4684L5612,4699L5635,4699L5635,4698L5716,4698L5716,4868L5635,4868L5635,4977L5645,4977L5645,5016L5634,5016L5634,5054L5631,5054L5631,5089L5827,5137L5879,5149L5882,5138L5890,5140L5893,5126L5893,4632L5873,4632"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,370.4)">
        <path
          d="M1504,2341L1685,2341L1685,2320L1762,2320L1762,1589L1504,1589L1504,2341"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,1.52)">
        <path
          d="M5980,3592L5980,3649L5989,3649L5989,3711L6204,3711L6453,3462L6288,3297L6278,3307L6265,3293L5980,3592"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-40.96)">
        <path
          d="M5907,3412L5895,3462L5895,3919L5912,3919L5912,3946L5980,3946L6265,3647L6251,3633L6261,3624L6094,3457L5907,3412"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.119887,0.00521247,0.00521247,-0.119887,-19.1913,833.017)">
        <path
          d="M1607.97,3717.5L1677.03,3717.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,99.08)">
        <path
          d="M1138,2874L1138,2928L1185,3339L1359,3307L1307,2852L1210,2852L1210,2874L1138,2874"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0762849,0.0926316,0.0926316,-0.0762849,-40.9763,10.3482)">
        <path
          d="M7149.98,3827L7194.02,3827"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0916064,-0.0775131,-0.0775131,-0.0916064,499.089,1290.45)">
        <path
          d="M7171.99,3808.5L7189.02,3808.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-108.76)">
        <path
          d="M7254,4341L7284,4310L7302,4329L7618,4013L7600,3996L7639,3958L7656,3975L7681,3950L7639,3908L7707,3840L7749,3882L7827,3805L7684,3582L7550,3716L7554,3720L7528,3746L7524,3742L7172,4096L7184,4111L7174,4120L7176,4122L7254,4340"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-320.08)">
        <path
          d="M6519,4674L6519,5032L6750,4858L6715,4652L6519,4652"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0272676,-0.116861,-0.116861,-0.0272676,1098.97,1131.56)">
        <path
          d="M6084.1,4564L6114.9,4564"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-307.72)">
        <path
          d="M5893,4571L5893,4957L5890,4971L5898,4973L5895,4984L6096,5032L6103,5002L6103,4549L5968,4549L5968,4571L5893,4571"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.">
      <g transform="matrix(6.516,0,0,6.516,350.627,605.72)" />
      <text
        x="332.52px"
        y="605.72px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 69'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,131.987,605.48)" />
      <text
        x="113.88px"
        y="605.48px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 02'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,913.067,648.32)" />
      <text
        x="894.96px"
        y="648.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 56'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,994.187,629.24)" />
      <text
        x="976.08px"
        y="629.24px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 55'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,765.467,653.72)" />
      <text
        x="747.36px"
        y="653.72px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 59'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,841.067,662.36)" />
      <text
        x="822.96px"
        y="662.36px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 57'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,440.627,605)" />
      <text
        x="422.52px"
        y="605px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 64'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,494.627,613.64)" />
      <text
        x="476.52px"
        y="613.64px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 63'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,577.067,614.6)" />
      <text
        x="558.96px"
        y="614.6px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 62'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,839.867,297.56)" />
      <text
        x="821.76px"
        y="297.56px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 34'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,938.507,406.64)" />
      <text
        x="920.4px"
        y="406.64px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 38'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,760.307,460.04)" />
      <text
        x="742.2px"
        y="460.04px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 42'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,839.627,512.6)" />
      <text
        x="821.52px"
        y="512.6px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 40'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,738.467,519.32)" />
      <text
        x="720.36px"
        y="519.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 49'}
      </text>
      <g>
        <text
          x="736.8px"
          y="422.48px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF 43'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,611.867,425)" />
        <text
          x="593.76px"
          y="425px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF 47'}
        </text>
      </g>
      <g transform="matrix(6.516,0,0,6.516,408.707,470.48)" />
      <text
        x="390.6px"
        y="470.48px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 04'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,417.947,389.6)" />
      <text
        x="399.84px"
        y="389.6px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 09'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,379.692,398)" />
      <text
        x="356.88px"
        y="398px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 08A'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,537.587,427.4)" />
      <text
        x="519.48px"
        y="427.4px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 13'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,321.227,417.68)" />
      <text
        x="303.12px"
        y="417.68px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 08'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,155.353,468.44)" />
      <text
        x="143.4px"
        y="468.44px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'14C'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,112.307,435.68)" />
      <text
        x="94.2px"
        y="435.68px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 07'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,177.673,462.44)" />
      <text
        x="165.72px"
        y="462.44px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'14B'}
      </text>
      <g>
        <text
          x="167.88px"
          y="456.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,154.489,462.56)" />
        <text
          x="145.44px"
          y="462.56px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF'}
        </text>
      </g>
      <g transform="matrix(6.516,0,0,6.516,100.907,554.84)" />
      <text
        x="82.8px"
        y="554.84px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 03'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,112.067,524.96)" />
      <text
        x="93.96px"
        y="524.96px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 05'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,704.627,259.16)" />
      <text
        x="686.52px"
        y="259.16px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 30'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,746.627,191.6)" />
      <text
        x="728.52px"
        y="191.6px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 33'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,612.827,211.16)" />
      <text
        x="594.72px"
        y="211.16px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 27'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,633.046,159.32)" />
      <text
        x="607.92px"
        y="159.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF '}
        <tspan x="621.093px " y="159.32px ">
          {'2'}
        </tspan>
        {'7A'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,641.005,251.48)" />
      <text
        x="629.051px"
        y="251.48px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'28B'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,640.14,245.36)" />
      <text
        x="631.091px"
        y="245.36px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,197.027,337.16)" />
      <text
        x="178.92px"
        y="337.16px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 15'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,170.507,269.96)" />
      <text
        x="152.4px"
        y="269.96px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 16'}
      </text>
    </g>
    <g id="_1A_Leaseline1">
      <g transform="matrix(0.12,0,0,0.12,0,370.4)">
        <path
          d="M2117,2045L2024,2045L2024,1589L1779,1589L1779,1600L1762,1600L1762,2320L1839,2320L1839,2341L2117,2341L2117,2045"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      {renderUnitWithTooltip('GF-01', 
        <g id="GF-01" transform="matrix(0.12,0,0,0.12,0,370.04)">
          <path
            d="M1168,2344L1270,2344L1270,2333L1309,2333L1309,2344L1348,2344L1348,2320L1504,2320L1504,1589L1246,1589L1246,1892L1168,1892L1168,2344"
            style={{
              fill: isHighlighted('GF-01') ? 'rgb(255, 200, 0)' : 'none',
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-01') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-01') ? 9 : 7,
              ...getHighlightStyles('GF-01'),
            }}
          />
        </g>
      )}
      <g transform="matrix(0.12,0,0,0.12,0,378.08)">
        <path
          d="M3473,2341L3473,2320L3542,2320L3542,2341L3570,2341L3570,2065L3591,2065L3591,2084L3828,2084L3826,1599L3831,1569L3570,1525L3386,1525L3386,1558L3390,1558L3390,1597L3387,1597L3387,2234L3428,2234L3428,2341L3473,2341"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,470.96)">
        <path
          d="M3476,1546L3475,1544L3473,1543L3471,1544L3470,1546L3471,1548L3473,1549L3475,1548L3476,1546Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,470.96)">
        <path
          d="M3545,1546L3544,1544L3542,1543L3540,1544L3539,1546L3540,1548L3542,1549L3544,1548L3545,1546Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,476)">
        <path
          d="M3545,1525L3544,1523L3542,1522L3540,1523L3539,1525L3540,1527L3542,1528L3544,1527L3545,1525Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,476)">
        <path
          d="M3573,1525L3572,1523L3570,1522L3568,1523L3567,1525L3568,1527L3570,1528L3572,1527L3573,1525Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,409.76)">
        <path
          d="M3573,1801L3572,1799L3570,1798L3568,1799L3567,1801L3568,1803L3570,1804L3572,1803L3573,1801Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,409.76)">
        <path
          d="M3594,1801L3593,1799L3591,1798L3589,1799L3588,1801L3589,1803L3591,1804L3593,1803L3594,1801Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,414.32)">
        <path
          d="M3594,1782L3593,1780L3591,1779L3589,1780L3588,1782L3589,1784L3591,1785L3593,1784L3594,1782Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,414.32)">
        <path
          d="M3831,1782L3830,1780L3828,1779L3826,1780L3825,1782L3826,1784L3828,1785L3830,1784L3831,1782Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,297.92)">
        <path
          d="M3829,2267L3828,2265L3826,2264L3824,2265L3823,2267L3824,2269L3826,2270L3828,2269L3829,2267Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,290.72)">
        <path
          d="M3834,2297L3833,2295L3831,2294L3829,2295L3828,2297L3829,2299L3831,2300L3833,2299L3834,2297Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,280.16)">
        <path
          d="M3573,2341L3572,2339L3570,2338L3568,2339L3567,2341L3568,2343L3570,2344L3572,2343L3573,2341Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,280.16)">
        <path
          d="M3389,2341L3388,2339L3386,2338L3384,2339L3383,2341L3384,2343L3386,2344L3388,2343L3389,2341Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,288.08)">
        <path
          d="M3389,2308L3388,2306L3386,2305L3384,2306L3383,2308L3384,2310L3386,2311L3388,2310L3389,2308Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,288.08)">
        <path
          d="M3393,2308L3392,2306L3390,2305L3388,2306L3387,2308L3388,2310L3390,2311L3392,2310L3393,2308Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,297.44)">
        <path
          d="M3393,2269L3392,2267L3390,2266L3388,2267L3387,2269L3388,2271L3390,2272L3392,2271L3393,2269Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,297.44)">
        <path
          d="M3390,2269L3389,2267L3387,2266L3385,2267L3384,2269L3385,2271L3387,2272L3389,2271L3390,2269Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,450.32)">
        <path
          d="M3390,1632L3389,1630L3387,1629L3385,1630L3384,1632L3385,1634L3387,1635L3389,1634L3390,1632Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,450.32)">
        <path
          d="M3431,1632L3430,1630L3428,1629L3426,1630L3425,1632L3426,1634L3428,1635L3430,1634L3431,1632Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,476)">
        <path
          d="M3431,1525L3430,1523L3428,1522L3426,1523L3425,1525L3426,1527L3428,1528L3430,1527L3431,1525Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,420.08)">
        <path
          d="M5678,2114L5678,2135L6085,2135L6085,1516L6092,1486L5653,1381L5650,1395L5612,1385L5605,1415L5605,1885L5630,1885L5630,1902L5605,1902L5605,2114L5678,2114"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,452.48)">
        <path
          d="M5962,1866L5962,2018L6001,2018L6001,2029L6078,2029L6078,2008L6155,2008L6155,2029L6529,2029L6529,1352L6536,1323L6092,1217L6085,1246L6085,1866L5962,1866"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,472.04)">
        <path
          d="M7184,1314L7169,1275L7108,1298L6771,1217L6767,1230L6730,1221L6723,1248L6723,1544L6529,1544L6529,1866L6968,1866L6968,1850L7001,1850L7001,1843L7068,1843L7068,1866L7184,1866L7184,1314"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,408.08)">
        <path
          d="M7172,1808L7171,1806L7169,1805L7167,1806L7166,1808L7167,1810L7169,1811L7171,1810L7172,1808Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,413.6)">
        <path
          d="M7111,1785L7110,1783L7108,1782L7106,1783L7105,1785L7106,1787L7108,1788L7110,1787L7111,1785Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,394.16)">
        <path
          d="M6774,1866L6773,1864L6771,1863L6769,1864L6768,1866L6769,1868L6771,1869L6773,1868L6774,1866Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,397.28)">
        <path
          d="M6770,1853L6769,1851L6767,1850L6765,1851L6764,1853L6765,1855L6767,1856L6769,1855L6770,1853Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,395.12)">
        <path
          d="M6733,1862L6732,1860L6730,1859L6728,1860L6727,1862L6728,1864L6730,1865L6732,1864L6733,1862Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,401.6)">
        <path
          d="M6726,1835L6725,1833L6723,1832L6721,1833L6720,1835L6721,1837L6723,1838L6725,1837L6726,1835Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,472.64)">
        <path
          d="M6726,1539L6725,1537L6723,1536L6721,1537L6720,1539L6721,1541L6723,1542L6725,1541L6726,1539Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,472.64)">
        <path
          d="M6532,1539L6531,1537L6529,1536L6527,1537L6526,1539L6527,1541L6529,1542L6531,1541L6532,1539Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,549.92)">
        <path
          d="M6532,1217L6531,1215L6529,1214L6527,1215L6526,1217L6527,1219L6529,1220L6531,1219L6532,1217Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,549.92)">
        <path
          d="M6971,1217L6970,1215L6968,1214L6966,1215L6965,1217L6966,1219L6968,1220L6970,1219L6971,1217Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,546.08)">
        <path
          d="M6971,1233L6970,1231L6968,1230L6966,1231L6965,1233L6966,1235L6968,1236L6970,1235L6971,1233Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,546.08)">
        <path
          d="M7004,1233L7003,1231L7001,1230L6999,1231L6998,1233L6999,1235L7001,1236L7003,1235L7004,1233Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,544.4)">
        <path
          d="M7004,1240L7003,1238L7001,1237L6999,1238L6998,1240L6999,1242L7001,1243L7003,1242L7004,1240Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,544.4)">
        <path
          d="M7071,1240L7070,1238L7068,1237L7066,1238L7065,1240L7066,1242L7068,1243L7070,1242L7071,1240Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,549.92)">
        <path
          d="M7071,1217L7070,1215L7068,1214L7066,1215L7065,1217L7066,1219L7068,1220L7070,1219L7071,1217Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,549.92)">
        <path
          d="M7187,1217L7186,1215L7184,1214L7182,1215L7181,1217L7182,1219L7184,1220L7186,1219L7187,1217Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,446)">
        <path
          d="M7184,2083L7451,2083L7451,2060L7518,2060L7518,2083L7827,2083L7827,1823L7887,1823L7887,1260L7870,1217L7649,1302L7655,1316L7618,1330L7608,1304L7462,1360L7474,1390L7441,1403L7436,1389L7169,1492L7184,1531L7184,2083"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-157.84)">
        <path
          d="M7512,4139L7538,4113L7550,4125L7684,3991L7483,3827L7255,4055L7267,4068L7216,4119L7204,4106L6933,4377L7149,4499L7159,4490L7172,4505L7524,4151L7512,4139"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-170.56)">
        <path
          d="M7541,4219L7540,4217L7538,4216L7536,4217L7535,4219L7536,4221L7538,4222L7540,4221L7541,4219Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-167.68)">
        <path
          d="M7553,4207L7552,4205L7550,4204L7548,4205L7547,4207L7548,4209L7550,4210L7552,4209L7553,4207Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-199.84)">
        <path
          d="M7687,4341L7686,4339L7684,4338L7682,4339L7681,4341L7682,4343L7684,4344L7686,4343L7687,4341Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-239.2)">
        <path
          d="M7486,4505L7485,4503L7483,4502L7481,4503L7480,4505L7481,4507L7483,4508L7485,4507L7486,4505Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-184.48)">
        <path
          d="M7258,4277L7257,4275L7255,4274L7253,4275L7252,4277L7253,4279L7255,4280L7257,4279L7258,4277Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-181.36)">
        <path
          d="M7270,4264L7269,4262L7267,4261L7265,4262L7264,4264L7265,4266L7267,4267L7269,4266L7270,4264Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-169.12)">
        <path
          d="M7219,4213L7218,4211L7216,4210L7214,4211L7213,4213L7214,4215L7216,4216L7218,4215L7219,4213Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-172.24)">
        <path
          d="M7207,4226L7206,4224L7204,4223L7202,4224L7201,4226L7202,4228L7204,4229L7206,4228L7207,4226Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-107.2)">
        <path
          d="M6936,3955L6935,3953L6933,3952L6931,3953L6930,3955L6931,3957L6933,3958L6935,3957L6936,3955Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-77.92)">
        <path
          d="M7152,3833L7151,3831L7149,3830L7147,3831L7146,3833L7147,3835L7149,3836L7151,3835L7152,3833Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-80.08)">
        <path
          d="M7162,3842L7161,3840L7159,3839L7157,3840L7156,3842L7157,3844L7159,3845L7161,3844L7162,3842Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-76.48)">
        <path
          d="M7175,3827L7174,3825L7172,3824L7170,3825L7169,3827L7170,3829L7172,3830L7174,3829L7175,3827Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-161.44)">
        <path
          d="M7527,4181L7526,4179L7524,4178L7522,4179L7521,4181L7522,4183L7524,4184L7526,4183L7527,4181Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-4.6)">
        <path
          d="M2408,3689L2408,3714L2465,3714L2465,3726L2795,3726L2795,3356L2779,3341L2767,3353L2744,3329L2731,3342L2408,3342L2408,3661L2424,3661L2424,3689L2408,3689"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      {renderUnitWithTooltip('GF-03',
        <g id="GF03" transform="matrix(0.12,0,0,0.12,0,276.44)">
          <path
            d="M543,2549L543,2510L553,2510L553,2444L532,2444L532,2164L1029,2164L1028,2366L988,2366L988,2413L898,2413L898,2549L543,2549"
            style={{
              fill: isHighlighted('GF-03') ? 'rgb(255, 200, 0)' : 'none',
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-03') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-03') ? 9 : 7,
              transition: 'all 0.3s ease',
            }}
          />
        </g>
      )}
    </g>
    <g transform="matrix(0.12,0,0,0.12,0,-430.48)">
      <g id="_1A_Leaseline2">
        <path
          d="M2984,5910L2984,5045L2963,5045L2963,4978L2984,4978L2984,4934L2973,4934L2973,4895L2984,4895L2984,4728L2990,4728L2990,4694L2620,4694L2654,5627L2937,5910L2984,5910"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.1">
      <g transform="matrix(6.516,0,0,6.516,237.978,417.08)" />
      <text
        x="215.891px"
        y="417.08px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 14F'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.2">
      <g transform="matrix(6.516,0,0,6.516,386.267,230.24)" />
      <text
        x="368.16px"
        y="230.24px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 19'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,549.827,209.6)" />
      <text
        x="531.72px"
        y="209.6px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 24'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,514.187,238.76)" />
      <text
        x="496.08px"
        y="238.76px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 23'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,346.187,198.44)" />
      <text
        x="328.08px"
        y="198.44px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 18'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,483.587,238.4)" />
      <text
        x="465.48px"
        y="238.4px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 21'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.3">
      <g transform="matrix(6.516,0,0,6.516,573.909,523.88)" />
      <text
        x="560.88px"
        y="523.88px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GFT'}
      </text>
    </g>
    <g id="_1A_Leaseline3">
      <g transform="matrix(0,-0.12,-0.12,0,1349.4,787.04)">
        <path
          d="M5370,5676L5454,5676L5417,6027L5333,6027L5370,5676"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-522.88)">
        <path
          d="M5630,5541L5630,5457L6001,5419L6478,5896L6419,5955L5970,5506L5630,5541"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-163.84)">
        <path
          d="M1759,4339L1918,4339L1995,4086L1849,4043L1759,4339"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-241.24)">
        <path
          d="M1854,4672L1996,4715L2044,4559L1797,4312L1738,4371L1897,4530L1854,4672"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-308.8)">
        <path
          d="M2780,4949L2810,4949L2810,4977L2937,4977L2937,4896L2654,4613L2654,4769L2780,4899L2780,4949"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_Leaseline4">
      {renderUnitWithTooltip('GF-19',
        <g id="GF19" transform="matrix(0.12,0,0,0.12,0,-378.04)">
          <path
            d="M3023,5473L3312,5473L3312,5277L3303,5277L3303,5255L3312,5255L3312,4694L2984,4694L2984,5473L2984,5459L3023,5459L3023,5473"
            style={{
              fill: isHighlighted('GF-19') ? 'rgb(255, 200, 0)' : 'none',
              fillRule: 'nonzero',
              stroke: isHighlighted('GF-19') ? 'rgb(255, 150, 0)' : 'rgb(76,76,76)',
              strokeWidth: isHighlighted('GF-19') ? 9 : 7,
              transition: 'all 0.3s ease',
            }}
          />
        </g>
      )}
      <g id="GF20" transform="matrix(0.12,0,0,0.12,0,-430.48)">
        <path
          d="M3312,5910L3828,5909L3828,5295L4002,5295L4002,5218L3974,5218L3974,5152L3991,5152L3991,5113L4002,5113L4002,4769L4008,4769L4008,4715L3929,4694L3312,4694L3312,5692L3328,5692L3328,5720L3312,5720L3312,5910"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_Leaseline5">
      <g transform="matrix(0.12,0,0,0.12,0,207.2)">
        <path
          d="M738,2549L738,2620L532,2620L532,2741L1029,2741L1029,2549L738,2549"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,410)">
        <path
          d="M5311,2260L5533,2260L5533,2216L5605,2216L5605,1496L5615,1456L5129,1340L5119,1381L5119,2082L5311,2082L5311,2260"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,24.56)">
        <path
          d="M3898,3231L3898,2821L3893,2821L3893,2775L4453,2775L4607,2958L4607,3021L4603,3025L4587,3025L4587,3044L4592,3044L4592,3083L4603,3083L4603,3604L4325,4037L3895,4037L3895,4005L3909,4005L3909,3965L3903,3965L3903,3915L3898,3915L3897,3589L4273,3589L4273,3231L3898,3231"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.116709,0.0279088,0.0279088,-0.116709,-55.8018,682.166)">
        <path
          d="M5274.11,2638L5557.89,2638"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0235339,-0.11767,-0.11767,-0.0235339,879.287,1213.04)">
        <path
          d="M5251.89,2855.83L5267.19,2855.83L5774.15,2957.22L5770.03,2977.81L5846.52,2993.11"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,24.08)">
        <path
          d="M5166,3408L5184,3408"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-58)">
        <path
          d="M5560,3758L5548,3758L5548,3742L5560,3742"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-114.4)">
        <path
          d="M5549,3985L5563,3985"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g id="GF38" transform="matrix(0.12,0,0,0.12,0,-25)">
        <path
          d="M7303,3695L7679,3939L8052,3795L8153,3443L8007,3293L7830,3468L7792,3430L7771,3450L7673,3352L7694,3332L7648,3286L7302,3631L7308,3637L7281,3664L7311,3684L7303,3695"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.4">
      <g transform="matrix(6.516,0,0,6.516,443.267,199.64)" />
      <text
        x="425.16px"
        y="199.64px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 20'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.5">
      <g transform="matrix(6.516,0,0,6.516,572.593,530.6)" />
      <text
        x="560.64px"
        y="530.6px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'61A'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.6">
      <g transform="matrix(6.516,0,0,6.516,1024.33,578.96)" />
      <text
        x="1001.52px"
        y="578.96px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 53B'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,1087.79,558.32)" />
      <text
        x="1069.68px"
        y="558.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 54'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.7">
      <g transform="matrix(6.516,0,0,6.516,1037.29,553.4)" />
      <text
        x="1014.48px"
        y="553.4px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 53A'}
      </text>
    </g>
    <g id="_1A_Leaseline6">
      <g transform="matrix(0.12,0,0,0.12,0,95.24)">
        <path
          d="M1359,3339L1555,3303L1519,3020L1623,3020L1605,2884L1485,2884L1485,2906L1418,2906L1418,2884L1307,2884L1359,3339"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,370.4)">
        <path
          d="M2514,2341L2514,2329L2537,2329L2537,1603L2518,1603L2518,1589L2024,1589L2024,2045L2117,2045L2117,2320L2183,2320L2183,2341L2514,2341"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,457.76)">
        <path
          d="M2517,1601L2516,1599L2514,1598L2512,1599L2511,1601L2512,1603L2514,1604L2516,1603L2517,1601Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,457.76)">
        <path
          d="M2540,1601L2539,1599L2537,1598L2535,1599L2534,1601L2535,1603L2537,1604L2539,1603L2540,1601Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,283.52)">
        <path
          d="M2540,2327L2539,2325L2537,2324L2535,2325L2534,2327L2535,2329L2537,2330L2539,2329L2540,2327Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,283.52)">
        <path
          d="M2521,2327L2520,2325L2518,2324L2516,2325L2515,2327L2516,2329L2518,2330L2520,2329L2521,2327Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,280.16)">
        <path
          d="M2521,2341L2520,2339L2518,2338L2516,2339L2515,2341L2516,2343L2518,2344L2520,2343L2521,2341Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,280.16)">
        <path
          d="M2027,2341L2026,2339L2024,2338L2022,2339L2021,2341L2022,2343L2024,2344L2026,2343L2027,2341Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,389.6)">
        <path
          d="M2027,1885L2026,1883L2024,1882L2022,1883L2021,1885L2022,1887L2024,1888L2026,1887L2027,1885Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,389.6)">
        <path
          d="M2120,1885L2119,1883L2117,1882L2115,1883L2114,1885L2115,1887L2117,1888L2119,1887L2120,1885Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,455.6)">
        <path
          d="M2120,1610L2119,1608L2117,1607L2115,1608L2114,1610L2115,1612L2117,1613L2119,1612L2120,1610Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,455.6)">
        <path
          d="M2186,1610L2185,1608L2183,1607L2181,1608L2180,1610L2181,1612L2183,1613L2185,1612L2186,1610Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,460.64)">
        <path
          d="M2186,1589L2185,1587L2183,1586L2181,1587L2180,1589L2181,1591L2183,1592L2185,1591L2186,1589Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-358.36)">
        <path
          d="M3828,5309L4027,5309L4027,5295L4066,5295L4066,4716L4002,4716L4002,4694L3828,4694L3828,5309"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-426.16)">
        <path
          d="M4344,5874L4344,5696L4365,5696L4365,5644L4344,5644L4344,5259L4372,5259L4372,5198L4344,5198L4344,5178L4351,5178L4351,4911L4128,4910L4128,4894L4069,4894L4069,4733L4063,4733L4063,4694L4635,4849L4635,5150L4620,5150L4620,5189L4635,5189L4635,5678L4623,5678L4623,5695L4635,5695L4635,5700L4460,5874L4344,5874"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,94.64)">
        <path
          d="M1609,2920L1623,3025L1519,3025L1555,3308L1723,3274L1676,2920L1609,2920"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0260317,-0.117142,-0.117142,-0.0260317,828.92,1246.9)">
        <path
          d="M5543.17,2618.5L5570.83,2618.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,426.56)">
        <path
          d="M6536,1539L6529,1568L6529,1923L6724,1923L6723,1774L6723,1687L6724,1687L6724,1626L6733,1587L6536,1539"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,1259.64,-309.28)">
        <path
          d="M5357,4721L5370,4721L5370,4781L5377,4811L5120,4873"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-345.52)">
        <path
          d="M5377,5143L5377,4753L5219,4753L5219,4970L5140,4970L5140,5023"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-397.72)">
        <path
          d="M5082,5539L5086,5526L5123,5535L5127,5519L5127,5405L5218,5405L5218,4792L4829,4792L4829,5478L5082,5539"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-311.2)">
        <path
          d="M5089,4805L5088,4803L5086,4802L5084,4803L5083,4805L5084,4807L5086,4808L5088,4807L5089,4805Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-309.04)">
        <path
          d="M5126,4796L5125,4794L5123,4793L5121,4794L5120,4796L5121,4798L5123,4799L5125,4798L5126,4796Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-312.88)">
        <path
          d="M5130,4812L5129,4810L5127,4809L5125,4810L5124,4812L5125,4814L5127,4815L5129,4814L5130,4812Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-340.24)">
        <path
          d="M5130,4926L5129,4924L5127,4923L5125,4924L5124,4926L5125,4928L5127,4929L5129,4928L5130,4926Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-340.24)">
        <path
          d="M5221,4926L5220,4924L5218,4923L5216,4924L5215,4926L5216,4928L5218,4929L5220,4928L5221,4926Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-487.36)">
        <path
          d="M5221,5539L5220,5537L5218,5536L5216,5537L5215,5539L5216,5541L5218,5542L5220,5541L5221,5539Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-487.36)">
        <path
          d="M4832,5539L4831,5537L4829,5536L4827,5537L4826,5539L4827,5541L4829,5542L4831,5541L4832,5539Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-322.72)">
        <path
          d="M4832,4853L4831,4851L4829,4850L4827,4851L4826,4853L4827,4855L4829,4856L4831,4855L4832,4853Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-336.76)">
        <path
          d="M5377,5102L5549,5143L5549,5078L5545,5078L5545,4757L5539,4757L5539,4712L5545,4712L5545,4680L5377,4680L5377,5102"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,175.28)">
        <path
          d="M6618,3208L7088,3320L7105,3304L7066,3265L7082,3248L7136,3302L7236,3201L7191,3157L7207,3141L7238,3172L7258,3152L7235,2796L6675,2236L6667,2244L6661,2238L6409,2482L6409,2597L6558,2597L6558,2576L6599,2576L6599,2658L6610,2658L6610,2697L6599,2697L6599,2938L6603,2938L6603,2983L6613,2983L6613,2997L6768,2997L6768,3038L6749,3038L6750,3120L6618,3120L6618,3208"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,383.36)">
        <path
          d="M4325,1625L4325,1608L3831,1525L3828,1541L3828,2040L3591,2040L3591,2049L3570,2049L3570,2297L4020,2297L4020,2285L4059,2285L4059,2275L4127,2275L4127,2297L4344,2297L4344,1625L4325,1625"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,385.88)">
        <path
          d="M4364,1588L5063,1525L5129,1541L5119,1581L5119,2276L4711,2276L4711,2254L4641,2254L4641,2276L4344,2276L4344,1604L4364,1604L4364,1588"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g transform="matrix(0.12,0,0,0.12,0,401.72)">
      <g id="_1A_Leaseline7">
        <path
          d="M7870,1586L7887,1629L7887,2192L7959,2192L7959,2181L8006,2181L8006,2192L8563,2192L8563,2169L8630,2169L8630,2192L8730,2192L8808,2115L8408,1715L8395,1727L8362,1695L8304,1753L8243,1691L8300,1633L8198,1530L8201,1527L8151,1477L7870,1586"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_Leaseline8">
      <g transform="matrix(0.12,0,0,0.12,0,94.52)">
        <path
          d="M3471,2975L3471,2909L3493,2909L3493,2774L3053,2774L3053,3455L3828,3455L3828,3377L3824,3377L3824,3332L3828,3332L3828,3237L3731,3237L3731,3272L3611,3272L3611,3237L3570,3237L3570,3033L3493,3033L3493,2975L3471,2975"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-474.04)">
        <path
          d="M5893,5734L5969,5734L5969,5849L6011,5869L6627,5869L6627,5858L6666,5858L6666,5869L6703,5869L6696,5824L5970,5098L5630,5134L5630,5178L5637,5178L5637,5284L5893,5284L5893,5297L5914,5297L5914,5324L5893,5324L5893,5398L5913,5398L5913,5426L5893,5426L5893,5734"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,61.76)">
        <path
          d="M5966,3543L6070,3543L6070,3522L6143,3522L6143,3543L6409,3543L6409,3428L6661,3184L6656,3178L6663,3170L6453,2959L6204,3209L5977,3209L5977,3248L5966,3248L5966,3543"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,320.48)">
        <path
          d="M8207,2101L8251,2143L8261,2133L8273,2145L8265,2152L8551,2437L8566,2421L8621,2475L8788,2308L8384,1905L8309,1871L8207,2101"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,32.48)">
        <path
          d="M4862,3173L4876,3173L4876,3213L4862,3213L4862,3593L5279,4075L5554,4141L5561,4113L5561,3596L5539,3596L5539,3516L5185,3516L5185,3387L5166,3387L5166,3337L5185,3337L5185,3165L5561,3165L5561,3152L5539,3152L5539,3080L5561,3080L5561,3003L5548,3003L5548,2987L5561,2987L5561,2876L5555,2876L5555,2832L5561,2832L5561,2799L5549,2799L5549,2760L5564,2760L5564,2717L5095,2605L4858,2893L4858,3014L4862,3014L4862,3173"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,262.16)">
        <path
          d="M8664,2670L8852,2482L8727,2357L8680,2404L8472,2195L8397,2162L8309,2357L8384,2391L8664,2670"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-175.48)">
        <path
          d="M1102,4436L907,4189L963,4043L897,4043L838,4199L1024,4435L1102,4436"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-422.44)">
        <path
          d="M2033,5399L2091,5399L2091,5397L2115,5397L2115,5160L2091,5160L2091,5138L2033,5138L2033,5399"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-398.44)">
        <path
          d="M2277,5550L2031,5211L2031,5199L2033,5199L2033,4938L2022,4938L1968,4720L1856,4748L1626,4925L1639,4942L1612,4962L1600,4945L1479,5038L1848,5407L1858,5397L1886,5424L1876,5434L2058,5617L2277,5550"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g transform="matrix(0.12,0,0,0.12,0,-414.88)">
      <g id="_1A_Leaseline9">
        <path
          d="M2528,5611L2249,4787L1968,4857L2022,5075L2091,5075L2091,5097L2115,5097L2115,5334L2091,5334L2091,5336L2031,5336L2031,5348L2277,5687L2528,5611"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.8">
      <g transform="matrix(6.516,0,0,6.516,231.107,213.44)" />
      <text
        x="213px"
        y="213.44px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 17'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.9">
      <g transform="matrix(6.516,0,0,6.516,283.704,218.48)" />
      <text
        x="260.891px"
        y="218.48px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 17A'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.10">
      <g transform="matrix(6.516,0,0,6.516,212.725,303.32)" />
      <text
        x="200.771px"
        y="303.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'16A'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,211.38,297.32)" />
      <text
        x="202.331px"
        y="297.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF'}
      </text>
    </g>
    <g id="_1A_Leaseline10">
      <g transform="matrix(-0.0294506,-0.11633,-0.11633,0.0294506,975.714,235.52)">
        <path
          d="M2058.31,5836.29L2139.8,5836.29L2139.18,5548.65L2057.2,5546.71L2058.31,5836.29"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,210.8)">
        <path
          d="M5567,2659L6533,2890L6532,2824L6519,2824L6519,2811L6529,2811L6529,2687L6525,2687L6525,2642L6529,2642L6529,2398L6463,2398L6463,2370L5999,2370L5999,2381L5961,2381L5961,2370L5560,2370L5560,2628L5557,2642L5570,2645L5567,2659"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.116691,0.0279868,0.0279868,-0.116691,-38.9641,653.489)">
        <path
          d="M6353.86,2066.94L6606.84,2066.94L6607.14,2250.06L6354.16,2250.06L6353.86,2066.94"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-522.04)">
        <path
          d="M4829,5828L5218,5828L5218,5768L5563,5768L5563,5578L5569,5578L5569,5539L4829,5617L4829,5828"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-301.72)">
        <path
          d="M6096,4982L6306,5032L6313,5005L6313,4499L6230,4499L6230,4521L6163,4521L6163,4499L6103,4499L6103,4952L6096,4982"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-301.48)">
        <path
          d="M6306,5030L6313,5032L6519,4877L6519,4519L6452,4519L6452,4497L6313,4497L6313,5003L6306,5030"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g transform="matrix(0.12,0,0,0.12,0,180.68)">
      <g id="_1A_Leaseline11">
        <path
          d="M5191,2739L5303,2739L5303,2687L5385,2687L5385,2703L5455,2703L5455,2605L5560,2605L5560,2879L5554,2906L5278,2840L5191,2739"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.11">
      <g transform="matrix(6.516,0,0,6.516,662.172,515.48)" />
      <text
        x="639.36px"
        y="515.48px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 47A'}
      </text>
    </g>
    <g id="_1A_Leaseline12">
      <g transform="matrix(0.12,0,0,0.12,0,-239.68)">
        <path
          d="M1386,4566L1329,4566L1329,4604L1346,4604L1346,4649L1742,4649L1742,4628L1771,4628L1771,4649L1796,4649L1841,4663L1846,4647L1857,4650L1897,4517L1731,4351L1587,4495L1514,4529L1487,4502L1422,4566L1386,4566"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-307.6)">
        <path
          d="M1346,5132L1422,5132L1487,5068L1514,5095L1587,5061L1731,4917L1262,4448L1213,4485L1005,5032L1042,5032L1042,5026L1318,5026L1318,5065L1346,5065L1346,5132"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,75.08)">
        <path
          d="M1672,2962L1672,3052L1721,3423L1759,3415L1761,3429L2106,3362L2069,3071L2054,3073L2017,3073L2017,3090L2000,3090L2000,3055L1870,3055L1870,2962L1672,2962"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,370.4)">
        <path
          d="M2558,1603L2538,1603L2538,2341L2691,2341L2691,2330L2730,2330L2730,2320L2797,2320L2797,2341L2981,2341L2981,2298L3314,2298L3314,2086L3237,2086L3237,2023L3055,2023L3055,1907L3313,1907L3313,1589L2558,1589L2558,1603"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,283.52)">
        <path
          d="M2541,2327L2540,2325L2538,2324L2536,2325L2535,2327L2536,2329L2538,2330L2540,2329L2541,2327Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,460.64)">
        <path
          d="M2541,1589L2540,1587L2538,1586L2536,1587L2535,1589L2536,1591L2538,1592L2540,1591L2541,1589Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,460.64)">
        <path
          d="M2694,1589L2693,1587L2691,1586L2689,1587L2688,1589L2689,1591L2691,1592L2693,1591L2694,1589Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,458)">
        <path
          d="M2694,1600L2693,1598L2691,1597L2689,1598L2688,1600L2689,1602L2691,1603L2693,1602L2694,1600Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,458)">
        <path
          d="M2733,1600L2732,1598L2730,1597L2728,1598L2727,1600L2728,1602L2730,1603L2732,1602L2733,1600Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,455.6)">
        <path
          d="M2733,1610L2732,1608L2730,1607L2728,1608L2727,1610L2728,1612L2730,1613L2732,1612L2733,1610Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,455.6)">
        <path
          d="M2800,1610L2799,1608L2797,1607L2795,1608L2794,1610L2795,1612L2797,1613L2799,1612L2800,1610Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,460.64)">
        <path
          d="M2800,1589L2799,1587L2797,1586L2795,1587L2794,1589L2795,1591L2797,1592L2799,1591L2800,1589Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,460.64)">
        <path
          d="M2984,1589L2983,1587L2981,1586L2979,1587L2978,1589L2979,1591L2981,1592L2983,1591L2984,1589Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,450.32)">
        <path
          d="M2984,1632L2983,1630L2981,1629L2979,1630L2978,1632L2979,1634L2981,1635L2983,1634L2984,1632Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,450.32)">
        <path
          d="M3317,1632L3316,1630L3314,1629L3312,1630L3311,1632L3312,1634L3314,1635L3316,1634L3317,1632Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,399.44)">
        <path
          d="M3317,1844L3316,1842L3314,1841L3312,1842L3311,1844L3312,1846L3314,1847L3316,1846L3317,1844Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,399.44)">
        <path
          d="M3240,1844L3239,1842L3237,1841L3235,1842L3234,1844L3235,1846L3237,1847L3239,1846L3240,1844Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,384.32)">
        <path
          d="M3240,1907L3239,1905L3237,1904L3235,1905L3234,1907L3235,1909L3237,1910L3239,1909L3240,1907Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,384.32)">
        <path
          d="M3058,1907L3057,1905L3055,1904L3053,1905L3052,1907L3053,1909L3055,1910L3057,1909L3058,1907Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,356.48)">
        <path
          d="M3058,2023L3057,2021L3055,2020L3053,2021L3052,2023L3053,2025L3055,2026L3057,2025L3058,2023Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,356.48)">
        <path
          d="M3316,2023L3315,2021L3313,2020L3311,2021L3310,2023L3311,2025L3313,2026L3315,2025L3316,2023Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,280.16)">
        <path
          d="M3316,2341L3315,2339L3313,2338L3311,2339L3310,2341L3311,2343L3313,2344L3315,2343L3316,2341Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,280.16)">
        <path
          d="M2561,2341L2560,2339L2558,2338L2556,2339L2555,2341L2556,2343L2558,2344L2560,2343L2561,2341Z"
          style={{
            fill: 'rgb(76,76,76)',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: '0.83px',
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,287.6)">
        <path
          d="M8472,1983L8409,1956L8425,1920L8413,1915L8552,1603L8725,1670L8727,1764L9429,2466L9370,2525L9361,2516L9345,2531L9354,2540L9242,2652L9191,2601L9175,2616L9087,2528L9098,2516L9085,2502L9033,2554L9046,2567L8909,2705L8891,2688L8844,2735L8992,2882L8944,2930L8937,2922L8909,2949L8917,2957L8857,3017L8605,2765L8788,2583L8664,2458L8853,2270L8727,2145L8680,2192L8472,1983"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,159.56)">
        <path
          d="M8272,2961L8397,3017L8552,2670L8388,2703L8272,2961L8397,3017"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-4.36)">
        <path
          d="M1986,3717L2052,3717L2052,3667L2066,3667L2066,3601L2063,3601L2063,3575L2046,3441L1943,3347L1671,3336L1671,3624L1870,3624L1870,3717L1986,3717"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,94.52)">
        <path
          d="M2465,2900L2465,2908L2421,2908L2421,2931L2410,2930L2410,3326L2540,3455L2776,3455L2776,3440L2815,3441L2814,3455L3053,3455L3053,2799L2987,2799L2987,2774L2795,2774L2795,2900L2465,2900"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-56.8)">
        <path
          d="M3596,3968L3568,3968L3568,3454L3820,3454L3820,3511L3824,3511L3824,3565L3828,3565L3828,3764L3817,3764L3817,3787L3828,3787L3828,4036L3596,4036L3596,3968L3568,3968L3568,3454"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-64.96)">
        <path
          d="M3247,4025L3286,4025L3286,4036L3493,4036L3493,4011L3568,4011L3568,3522L3247,3522L3247,4025"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-57.04)">
        <path
          d="M3062,3456L2919,3598L2938,3618L2929,3628L2991,3688L2840,3839L2795,3794L2795,4037L2959,4037L2959,3970L3247,3970L3247,3469L3208,3469L3208,3455L3062,3456"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,352.4)">
        <path
          d="M532,2164L663,2164L663,2142L730,2142L730,2039L688,2039L688,1916L532,1916L532,2164"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,352.4)">
        <path
          d="M730,2142L730,2164L898,2164L898,1916L688,1916L688,2039L730,2039L730,2164"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,412.14,934.34)">
        <path
          d="M1912.5,992.5L2291.5,992.5L2291.5,1672.5L1912.5,1672.5L1912.5,992.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-358.36)">
        <path
          d="M4066,5308L4344,5308L4344,4694L4188,4694L4188,4716L4127,4716L4127,4694L4066,4694L4066,4856L4098,4856L4098,4871L4066,4871L4066,5309"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-42.76)">
        <path
          d="M5641,3443L5647,3414L5647,3404L5631,3404L5631,3360L5907,3427L5895,3477L5895,3879L5796,3879L5796,4013L5633,4013L5633,3970L5656,3970L5656,3928L5633,3928L5633,3643L5649,3643L5649,3614L5633,3614L5633,3524L5627,3524L5627,3503L5633,3503L5633,3459L5627,3459L5627,3443L5641,3443"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g id="GF02" transform="matrix(0.12,0,0,0.12,0,347.12)">
        <path
          d="M809,2341L1168,2341L1168,2083L1246,2083L1246,1783L1033,1783L1033,1824L898,1824L898,2208L809,2208L809,2341"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_Leaseline13">
      <g transform="matrix(0.000925422,-0.119996,-0.119996,-0.000925422,645.295,1190.01)">
        <path
          d="M3958.06,927.01L4347.07,927.01L4341.95,1590.99L3952.93,1591.99L3958.06,927.01"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,717.9,1257.62)">
        <path
          d="M4528.5,1020.5L4917.5,1020.5L4917.5,1498.5L4528.5,1498.5L4528.5,1020.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,755.16,1294.88)">
        <path
          d="M4839,1188L5228,1188L5228,1331L4839,1331L4839,1188"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,0.12,0.12,0,469.98,69.74)">
        <path
          d="M4981.5,1330.5L5370.5,1330.5L5370.5,1188.5L4981.5,1188.5L4981.5,1330.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,531.2)">
        <path
          d="M3423,1446L3817,1446L3818,1317L3743,1317L3743,1144L3423,1144L3423,1446"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,437.36)">
        <path
          d="M809,1783L930,1783L930,1758L979,1758L980,1589L809,1589L809,1783"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,522.2)">
        <path
          d="M732,1143L1762,1143L1762,1522L790,1522L790,1258L732,1258L732,1143"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,437.36)">
        <path
          d="M979,1783L1002,1783L1002,1758L1046,1758L1046,1783L1097,1783L1097,1589L980,1589L980,1783L1002,1783L1002,1758"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,134.84)">
        <path
          d="M671,2996L738,2996L738,3077L1029,3077L1029,3074L1186,3044L1160,2818L672,2816L671,2996"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.12">
      <g transform="matrix(6.516,0,0,6.516,131.089,399.08)" />
      <text
        x="122.04px"
        y="399.08px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.13">
      <g transform="matrix(6.516,0,0,6.516,121.452,485.48)" />
      <text
        x="98.64px"
        y="485.48px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 07B'}
      </text>
    </g>
    <g id="_1A_UNIT-NO.14">
      <g transform="matrix(6.516,0,0,6.516,192.012,411.32)" />
      <text
        x="169.2px"
        y="411.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 14D'}
      </text>
    </g>
    <g id="_1A_Leaseline14">
      <g transform="matrix(0.12,0,0,0.12,0,23)">
        <path
          d="M1113,3354L1113,3282L980,3282L980,3081L845,3075L566,3354L482,3748L524,3748L524,3722L616,3722L616,3748L672,3748L1160,3750L1138,3562L1138,3354L1113,3354"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-32.44)">
        <path
          d="M980,3744L1138,3744L1138,3717L1127,3717L1127,3678L1138,3678L1138,3549L980,3543L980,3744"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0848528,-0.0848528,-0.0848528,-0.0848528,332.615,772.124)">
        <path
          d="M600.269,3602.35L849.17,3602.35L849.17,3671.65L516.83,3671.65L516.123,3603.06"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-25.48)">
        <path
          d="M1205,3735L1321,3735L1321,3498L1205,3494L1205,3735"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_Leaseline15">
      <g transform="matrix(0.0703222,0.0972357,0.0972357,-0.0703222,-344.391,371.527)">
        <path
          d="M2314.16,4678.26L2452.38,4678.26L2510.68,4845.9L2399.67,4926.18L2313.58,4677.45"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-212.92)">
        <path
          d="M4159,4521L4336,4521L4364,4494L4364,4298L4336,4270L4159,4270L4132,4298L4131,4494L4159,4521"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-14.32)">
        <path
          d="M1321,3405L1321,3642L1205,3642L1205,3731L1421,3731L1421,3709L1487,3709L1487,3731L1672,3731L1672,3420L1321,3405"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-166.96)">
        <path
          d="M1346,4104L1346,4365L1759,4365L1852,4060L1796,4043L1771,4043L1771,4064L1742,4064L1742,4043L1385,4043L1385,4104L1346,4104"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-175.48)">
        <path
          d="M1243,4175L1243,4115L1106,4115L1106,4132L1042,4132L1042,4115L984,4115L984,4043L963,4043L907,4189L1102,4436L1346,4436L1346,4175L1243,4175"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g id="GFT-14E" transform="matrix(0.12,0,0,0.12,0,212.24)">
        <path
          d="M1160,2774L1625,2774L1516,2474L1160,2539L1160,2774"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g transform="matrix(0.12,0,0,0.12,0,197.12)">
      <g id="_0_FOH-CORRIDOR">
        <path
          d="M1700,2640L1700,2802L2008,2802L2008,2572L1962,2572L1700,2640"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
    <g transform="matrix(0.12,0,0,0.12,0,-9.04)">
      <g id="_1A_Leaseline16">
        <path
          d="M2066,3614L2405,3614L2405,3478L2048,3478L2049,3479L2050,3485L2065,3607L2066,3614"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_0_FOH-CORRIDOR1">
      <g transform="matrix(0.12,0,0,0.12,0,-205.6)">
        <path
          d="M3168,4479L3772,4479L3820,4251L3168,4251L3168,4479"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0,0.12,0.12,0,586.2,-236.08)">
        <path
          d="M6796,1881L6992,1881L7073,2218L6871,2197L6796,1881"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-205.96)">
        <path
          d="M4402,4291L4538,4499L4821,4486L4822,4495L5043,4484L5093,4459L5111,4378L5087,4296L5067,4296L4578,4234L4402,4291"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-56.8)">
        <path
          d="M6507,3676L6783,3953L6830,3956L6904,3897L6904,3788L6649,3534L6507,3676"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.15">
      <g transform="matrix(6.516,0,0,6.516,660.805,251.48)" />
      <text
        x="648.851px"
        y="251.48px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'28A'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,659.94,245.36)" />
      <text
        x="650.891px"
        y="245.36px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF'}
      </text>
      <g>
        <text
          x="708.36px"
          y="259.16px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF 31A'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,753.707,265.52)" />
        <text
          x="735.6px"
          y="265.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF 31'}
        </text>
      </g>
      <g transform="matrix(6.516,0,0,6.516,778.307,259.16)" />
      <text
        x="760.2px"
        y="259.16px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 32'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,806.052,252.44)" />
      <text
        x="783.24px"
        y="252.44px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 32A'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,156.612,337.16)" />
      <text
        x="133.8px"
        y="337.16px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 15A'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,285.107,605.24)" />
      <text
        x="267px"
        y="605.24px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 70'}
      </text>
      <g>
        <text
          x="219.24px"
          y="605.24px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF 72'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,204.947,605.36)" />
        <text
          x="186.84px"
          y="605.36px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF 73'}
        </text>
      </g>
      <g transform="matrix(6.516,0,0,6.516,170.747,605.36)" />
      <text
        x="152.64px"
        y="605.36px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 01'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,652.067,624.92)" />
      <text
        x="633.96px"
        y="624.92px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 61'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,708.227,634.04)" />
      <text
        x="690.12px"
        y="634.04px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 60'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,803.507,636.2)" />
      <text
        x="785.4px"
        y="636.2px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 58'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,735.467,397.52)" />
      <text
        x="717.36px"
        y="397.52px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 44'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,701.147,397.52)" />
      <text
        x="683.04px"
        y="397.52px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 45'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,335.987,473.24)" />
      <text
        x="317.88px"
        y="473.24px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 06'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,452.627,390.32)" />
      <text
        x="434.52px"
        y="390.32px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 10'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,239.064,461.84)" />
      <text
        x="216.251px"
        y="461.84px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 14A'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,199.514,475.16)" />
      <text
        x="187.92px"
        y="475.16px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'14E'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,199.129,469.4)" />
      <text
        x="190.08px"
        y="469.4px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,517.907,316.4)" />
      <text
        x="499.8px"
        y="316.4px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 25'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,865.667,318.92)" />
      <text
        x="847.56px"
        y="318.92px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 35'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,883.307,344.72)" />
      <text
        x="865.2px"
        y="344.72px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 36'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,904.787,367.16)" />
      <text
        x="886.68px"
        y="367.16px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GF 37'}
      </text>
    </g>
    <g id="_1A_Leaseline17">
      <g transform="matrix(0,-0.12,-0.12,0,1007.52,969.92)">
        <path
          d="M4671,3539L4791,3539L4791,3791L4671,3791L4671,3539"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0849907,0.0847147,0.0847147,-0.0849907,76.0413,142.597)">
        <path
          d="M7131.44,2040.4L7566.32,2040.4L7644.38,2215.64L7131.73,2215.77L7131.44,2040.4"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1289.76,842.72)">
        <path
          d="M5149,5212L5605,5212L5605,5530L5149,5530L5149,5212"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1276.56,926.48)">
        <path
          d="M5586,5008L5756,5008L5756,4926L5586,4926L5586,5008"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1345.44,879.92)">
        <path
          d="M5529,5577L5999,5577L5999,5319L5529,5319L5529,5577"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1064.4,540.44)">
        <path
          d="M2960,5558L3397,5558L3397,5825L2960,5825L2960,5558"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.000677955,0.119998,0.119998,0.000677955,-279.389,423.815)">
        <path
          d="M390.918,3002.5L744.924,3002.5L746.082,2797.5L392.088,2795.5L390.918,3002.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,267.3,718.34)">
        <path
          d="M376.5,1495.5L820.5,1495.5L820.5,1762.5L376.5,1762.5L376.5,1495.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,534.92)">
        <path
          d="M7887,1146L8359,1146L8571,1359L8518,1413L7887,1413L7887,1146"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0848528,-0.0848528,-0.0848528,-0.0848528,479.185,1545.37)">
        <path
          d="M8974.07,1756.21L9169.23,1756.21L9169.23,2023.5L8974.77,2022.79L8974.07,1756.21"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-97.12)">
        <path
          d="M7689,3928L7830,4069L7960,3940L7777,3757L7648,3887L7689,3928"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,664.2,445.04)">
        <path
          d="M1056,4292L1171,4292L1171,4551L1056,4551L1056,4292"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0838487,0.0858451,0.0858451,-0.0838487,-219.774,459.077)">
        <path
          d="M2813.44,3663.23L2933.66,3663.23L2931.13,3878.17L2811.64,3876.06L2813.44,3663.23"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,839.46,1385.78)">
        <path
          d="M5677.5,1365.5L5849.5,1365.5L5849.5,1098.5L5677.5,1098.5L5677.5,1365.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,505.56,1027.52)">
        <path
          d="M2690,1769L3069,1769L3069,898L2690,898L2690,1769"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,0.12,0.12,0,-218.64,511.76)">
        <path
          d="M29,2287L901,2287"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1384.8,1021.76)">
        <path
          d="M6508,5021L6530,5021"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,439.52)">
        <path
          d="M8571,2154L9477,1248L9429,1200"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,586.4)">
        <path
          d="M5247,1065L7887,1065"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,576.68)">
        <path
          d="M7887,1146L7887,1065L5630,1065"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,562.76)">
        <path
          d="M5366,1262L5366,1065L5630,1065L5630,1181L5366,1181"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1167.9,684.5)">
        <path
          d="M4077.5,5381.5L4342.5,5381.5L4342.5,5663.5L4077.5,5663.5L4077.5,5381.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.0214663,-0.118064,-0.118064,0.0214663,1547.09,917.567)">
        <path
          d="M6675.46,5065L6742.54,5065"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,0.12,0.12,0,81.96,-56.44)">
        <path
          d="M3906,3590L4264,3590L4264,3214L3906,3214L3906,3590"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,72.68)">
        <path
          d="M3596,2957L3570,2957L3570,3419L3611,3419L3611,3454L3731,3454L3731,3419L3828,3419L3828,2957L3596,2957"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,24.68)">
        <path
          d="M5185,3581L5561,3581L5561,3230L5185,3230L5185,3402L5166,3402L5166,3452L5185,3452L5185,3581"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,-0.12,-0.12,0,1093.86,1336.46)">
        <path
          d="M6556.5,2497.5L6679.5,2497.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0,0.12,0.12,0,-209.94,385.1)">
        <path
          d="M991.5,2778.5L1066.5,2778.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,808.56,567.44)">
        <path
          d="M3315,1144L3423,1144"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-547.36)">
        <path
          d="M5569,5789L5630,5789"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,67.64)">
        <path
          d="M5895,2959L5796,2959L5796,3093L5633,3093L5633,3494L5895,3494L5895,2959"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,804,297.44)">
        <path
          d="M3313,2269L3387,2269"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-100)">
        <path
          d="M3824,3925L3898,3925"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,927.72,158.72)">
        <path
          d="M3828,2847L3903,2847"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-97.36)">
        <path
          d="M5561,3914L5627,3914"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,224.48)">
        <path
          d="M6529,2573L6603,2573"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.0839736,-0.085723,-0.085723,-0.0839736,473.378,1493.54)">
        <path
          d="M8397.7,1978.5L8466.3,1978.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,281.16,-47.2)">
        <path
          d="M1138,3705L1205,3705"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_Leaseline18">
      <g transform="matrix(0,-0.12,-0.12,0,666.66,425.42)">
        <path
          d="M1007.5,4513.5L1076.5,4513.5"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-568.24)">
        <path
          d="M2990,5876L3045,5876"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,968.52,-558.4)">
        <path
          d="M4008,5835L4063,5835"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
      <g transform="matrix(-0.12,0,0,0.12,1338.84,-373.84)">
        <path
          d="M5545,5066L5612,5066"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'rgb(76,76,76)',
            strokeWidth: 7,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.16">
      <g transform="matrix(6.516,0,0,6.516,131.725,405.44)" />
      <text
        x="119.771px"
        y="405.44px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'07A'}
      </text>
    </g>
    <g id="back_of_house">
      <g id="back_of_house_14" transform="matrix(0.12,0,0,0.12,0,366.56)">
        <path
          d="M732,2440L3315,2439L3315,2818L3423,2818L3423,2516L3743,2516L3743,2689L3818,2689L3820,2508L5247,2508L5247,2897L5366,2897L5366,2700L5630,2700L5630,2644L5897,2644L5897,2816L7887,2816L7887,2549L8359,2549L8571,2762L9097,2236L8891,2030L8844,2077L8992,2224L8857,2359L8605,2107L8621,2091L8566,2037L8551,2053L8456,1959L8408,2008L8808,2408L8730,2485L8630,2485L8630,2462L8563,2462L8563,2485L7827,2485L7827,2745L7518,2745L7518,2722L7451,2722L7451,2745L6155,2745L6155,2724L6078,2724L6078,2745L5962,2745L5962,2582L5678,2582L5678,2560L5605,2560L5605,2578L5533,2578L5533,2622L5311,2622L5311,2444L5119,2444L5119,2437L4711,2437L4711,2415L4641,2415L4641,2437L4127,2437L4127,2415L4059,2415L4059,2438L3542,2437L3542,2416L3473,2416L3473,2437L3428,2437L3428,2330L3387,2330L3387,1693L3313,1693L3314,2330L2981,2330L2981,2373L2797,2373L2797,2352L2730,2352L2730,2373L2183,2373L2183,2352L2117,2352L2117,2373L1839,2373L1839,2352L1685,2352L1685,2373L1504,2373L1504,2349L1348,2349L1348,2373L1168,2373L1168,2179L1097,2179L1097,2373L1046,2373L1046,2348L1002,2348L1002,2373L980,2373L979,2348L930,2348L930,2373L809,2373L809,2046L730,2046L730,2024L663,2024L663,2046L532,2046L532,1798L543,1798L543,1759L553,1759L553,1693L532,1693L532,1292L738,1292L738,1221L1029,1221L1029,1146L738,1146L738,1065L671,1065L670,1239L465,1239L465,2111L732,2111L732,2440"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_13" transform="matrix(0.12,0,0,0.12,0,359.84)">
        <path
          d="M9033,1952L9235,2154L9477,1912L9429,1864L9242,2050L9191,1999L9175,2014L9087,1926L9098,1914L9085,1900L9033,1952"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_12" transform="matrix(0.12,0,0,0.12,0,0.44)">
        <path
          d="M1113,3470L1113,3542L1138,3542L1138,3696L1210,3696L1210,3674L1418,3674L1418,3696L1485,3696L1485,3674L1605,3674L1609,3705L1676,3705L1672,3674L1672,3608L1487,3608L1487,3586L1421,3586L1421,3608L1205,3608L1205,3308L1138,3308L1138,3470L1113,3470"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_11" transform="matrix(0.12,0,0,0.12,0,-492.64)">
        <path
          d="M4344,5732L4344,5752L4372,5752L4372,5813L4188,5813L4188,5835L4127,5835L4127,5813L4066,5813L4066,5835L4002,5835L4002,5736L3974,5736L3974,5670L3991,5670L3991,5631L4002,5631L4002,5287L4069,5287L4069,5732L4344,5732"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_10" transform="matrix(0.12,0,0,0.12,0,-519.88)">
        <path
          d="M2984,5790L2984,5876L3045,5876L3045,5473L2984,5473L2984,5723L2963,5723L2963,5790L2984,5790"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_9" transform="matrix(0.12,0,0,0.12,0,-453.88)">
        <path
          d="M5545,5733L5618,5733L5618,5688L5612,5688L5612,5650L5635,5650L5635,5654L5806,5654L5806,5677L5873,5677L5873,5681L5893,5681L5893,5789L5968,5789L5968,5767L6163,5767L6163,5789L6230,5789L6230,5767L6452,5767L6452,5789L6519,5789L6519,5767L6715,5767L6703,5701L6666,5701L6666,5690L6627,5690L6627,5701L6011,5701L5969,5681L5969,5566L5893,5566L5893,5586L5635,5586L5635,5116L5637,5116L5637,5010L5563,5010L5563,5200L5536,5200L5536,5656L5545,5656L5545,5688L5539,5688L5539,5733L5545,5733"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_8" transform="matrix(0.12,0,0,0.12,0,-220.96)">
        <path
          d="M1042,4379L1243,4379L1243,4554L1385,4554L1385,4493L1346,4493L1346,4448L1329,4448L1329,4410L1346,4410L1346,4343L1318,4343L1318,4304L1042,4304L1042,4379"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_7" transform="matrix(0.12,0,0,0.12,0,32.84)">
        <path
          d="M2987,3313L3053,3313L3053,3288L3493,3288L3493,3423L3471,3423L3471,3489L3493,3489L3493,3547L3570,3547L3570,3289L3596,3289L3596,3221L3568,3221L3568,3196L3493,3196L3493,3221L2959,3221L2959,3288L2987,3288L2987,3313"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_6" transform="matrix(0.12,0,0,0.12,0,29.36)">
        <path
          d="M3828,3925L3903,3925L3903,3875L3898,3875L3898,2847L3828,2847L3828,3875L3824,3875L3824,3920L3828,3920L3828,3925"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_5" transform="matrix(0.12,0,0,0.12,0,63.56)">
        <path
          d="M6529,3914L6603,3914L6603,3869L6599,3869L6599,3507L6558,3507L6558,3528L5966,3528L5966,3193L5977,3194L5989,3194L5989,3132L5980,3132L5980,3075L5895,3075L5895,3528L5633,3528L5633,3084L5656,3084L5656,3042L5633,3042L5633,2638L5627,2638L5627,2617L5633,2617L5633,2573L5555,2573L5555,2617L5561,2617L5561,2821L5539,2821L5539,2893L5561,2893L5561,3257L5539,3257L5539,3337L5560,3337L5560,3597L6463,3597L6463,3625L6529,3625L6529,3869L6525,3869L6525,3914L6529,3914"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_4" transform="matrix(0.12,0,0,0.12,0,-333.52)">
        <path
          d="M1262,4664L1479,4497L2058,5076L1947,5231L1897,5299L1262,4664"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g
        id="back_of_house_3"
        transform="matrix(0.0889843,-0.0805096,-0.0805096,-0.0889843,509.7,872.303)"
      >
        <path
          d="M2157,4946.98L2326.92,4946.98L2927.67,5661.65L2502.95,5745.19L2157,4946.98"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g
        id="back_of_house_2"
        transform="matrix(0.119643,0.00925074,0.00925074,-0.119643,-47.353,796.332)"
      >
        <path
          d="M4668.71,4861.81L4863.29,4861.81L4794.14,5756.14L4603.1,5710.28L4668.71,4861.81"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g id="back_of_house_1" transform="matrix(0.12,0,0,0.12,0,-311.8)">
        <path
          d="M6313,5118L6633,5143L6787,4988L6914,4807L7063,4716L6696,4472L6750,4789L6313,5118"
          style={{
            fill: 'rgb(148,148,148)',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.17">
      <g>
        <text
          x="147.48px"
          y="406.52px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'GF'}
        </text>
        <g transform="matrix(6.516,0,0,6.516,163.8,412.28)" />
        <text
          x="144.971px"
          y="412.28px"
          style={{
            fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
            fontWeight: 700,
            fontSize: '6.516px',
          }}
        >
          {'14D-B'}
        </text>
      </g>
    </g>
    <g id="_0_BG-LAYER">
      <g transform="matrix(0.12,0,0,0.12,0,0.2)">
        <path
          d="M3816,5950L3816,6015L3063,6015L2781,6073L2393,6092L2099,6068L1716,6109L1352,6081L1091,6070L1001,6087L526,6084L535,5793L280,5794L281,3592L562,2759L1055,1803L1775,1256L2432,961L2682,921L3952,923L4608,906L4635,1296L4063,1141L4063,1180L4008,1180L4008,1126L3929,1105L3045,1105L3045,1139L2990,1139L2990,1105L2620,1105L2249,1328L1968,1398L1856,1426L1626,1603L1262,1883L1213,1920L1005,2467L1042,2467L1042,2536L984,2536L984,2579L963,2579L907,2725L1102,2971L845,3265L566,3544L482,3938L465,3938L465,5608L790,5608L790,5872L3817,5871L3816,5950"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
      <g transform="matrix(0.12,0,0,0.12,0,-9.52)">
        <path
          d="M3816,6096L8365,6096L8561,6146L8917,5867L9702,5081L9776,4855L8544,3666L8483,3800L8305,3623L8345,3247L7870,2695L7451,2208L7187,1901L6036,950L4608,987L4635,1377L4829,1346L5218,1305L5569,1268L5569,1307L5630,1307L5630,1263L5970,1228L6696,1953L7063,2197L7326,2383L7485,2592L7684,2755L7827,2978L7777,3027L7960,3210L8006,3164L8153,3314L8052,3666L8552,4079L8725,4146L8727,4240L9477,4990L8518,5950L7887,5950L7887,6031L3816,6031L3816,6096"
          style={{
            fill: 'none',
            fillRule: 'nonzero',
            stroke: 'black',
            strokeWidth: 6,
          }}
        />
      </g>
    </g>
    <g id="_1A_UNIT-NO.18">
      <g transform="matrix(6.516,0,0,6.516,168.674,534.44)" />
      <text
        x="157.08px"
        y="534.44px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'14E'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,172.269,528.56)" />
      <text
        x="159.24px"
        y="528.56px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GFT'}
      </text>
      <g transform="matrix(6.516,0,0,6.516,789.007,584.96)" />
      <text
        x="766.92px"
        y="584.96px"
        style={{
          fontFamily: "'Arial-BoldMT', 'Arial', sans-serif",
          fontWeight: 700,
          fontSize: '6.516px',
        }}
      >
        {'GFT 58'}
      </text>
    </g>
  </svg>
  );
};

export default GroundFloor;
