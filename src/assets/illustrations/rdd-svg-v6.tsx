/* eslint-disable */

import { cu } from '@fullcalendar/core/internal-common';
import { useRouter } from 'next/navigation';
import * as React from 'react';
import { SVGProps, useMemo } from 'react';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';
import { FORMFLOW, STATUSNAMES } from 'src/types/forms/form-names';
import { form } from 'src/theme/core/components/form';
import { toast } from 'sonner';
import OfflineFileUpload from 'src/sections/forms/offline-modal/file-upload';

const ITEM_COLORS = {
  success: 'rgb(142,187,162)',
  submitted: 'rgb(218,164,163)',
  neutral: 'rgb(229,228,220)',
} as const;

interface Props {
  forms: PtlfDashboard['rddFlowWidget'];
  id: string;
  offlineMode?: boolean;
}

const SvgComponent: React.FC<Props> = ({ forms, id, offlineMode }) => {
  const router = useRouter();
  const [offlineUploadOpen, setOfflineUploadOpen] = React.useState<number | null>(null);

  const colorCode = React.useCallback((statusId: number, locked?: boolean): string => {
    // INACCESIBLE YET
    if (locked) return '#e5e4dc';

    if (statusId === 1) return '#f8d7cd';

    // APPROVED
    if (statusId === 2) return '#ade597';

    // REJECTED
    if (statusId === 3 || statusId === 4) return '#e86f6f';

    // UNDER REVIEW
    if (statusId === 5) return '#f8d7cd';

    // EDITABLE
    return '#fff';
  }, []);

  // TODO - Move this outside of this component
  const formStatuses = useMemo(() => {
    return forms.reduce<Record<string, (typeof forms)[number]>>((acc, item) => {
      acc[item.formId.toString()] = item;
      return acc;
    }, {});
  }, [forms]);

  const redirectToForm = (event: React.MouseEvent<SVGElement, MouseEvent>) => {
    const formId = event.currentTarget.id.split('.F')[1];
    const formData = formStatuses[formId];
    const formLink = FORMFLOW[formId as keyof typeof FORMFLOW];

    if (offlineMode) {
      setOfflineUploadOpen(Number(formId));
      return;
    }

    if (!formData.isActive) {
      toast.error('Form locked');
      return;
    }

    router.push(formLink.link(id, formData?.statusId !== undefined));

    // router.push(
    //   FORMFLOW[formId as keyof typeof FORMFLOW].link(id, true)
    // )
  };

  return (
    <>
      {Array.from({ length: 31 }, (_, i) => (
        <OfflineFileUpload
          key={i + 2}
          formId={i + 2}
          unitId={id}
          open={offlineUploadOpen === i + 2}
          onClose={() => setOfflineUploadOpen(null)}
        />
      ))}
      <g id="Background" transform="matrix(0.913619,0,0,1.14382,-2.20437,0.370704)">
        <rect
          x={2.413}
          y={-0.324}
          width={3010.01}
          height={961.688}
          style={{
            fill: 'white',
          }}
        />
      </g>
      <g id="phase.5" transform="matrix(1,0,0,1,120,-1.91847e-13)">
        <g
          id="P5.group.highlight"
          transform="matrix(3.74646,-3.69141e-16,1.82647e-17,18.6589,1739.86,-877.088)"
        >
          <path
            d="M229.589,49.249L229.589,103.716C229.589,104.067 228.171,104.352 226.426,104.352L21.886,104.352C20.14,104.352 18.723,104.067 18.723,103.716L18.723,49.249C18.723,48.899 20.14,48.614 21.886,48.614L226.426,48.614C228.171,48.614 229.589,48.899 229.589,49.249Z"
            style={{
              fill: 'rgb(240,239,235)',
            }}
          />
        </g>
        <g id="P5.connectors">
          <g id="P5.arrow.16" transform="matrix(1,0,0,1.66667,-845,-366.667)">
            <g transform="matrix(1,-0,-0,0.6,725,220)">
              <path
                d="M2591.75,743.697L2585,748.197L2578.25,743.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M2585,700L2585,748.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P5.arrow.15" transform="matrix(1,0,0,1.66667,-845,-313.333)">
            <g transform="matrix(1,-0,-0,0.6,725,188)">
              <path
                d="M2591.75,613.697L2585,618.197L2578.25,613.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M2585,570L2585,618.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P5.arrow.14" transform="matrix(1,0,0,1.66667,-845,-260)">
            <g transform="matrix(1,-0,-0,0.6,725,156)">
              <path
                d="M2591.75,483.697L2585,488.197L2578.25,483.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M2585,440L2585,488.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P5.arrow.13" transform="matrix(1,0,0,1.70376,-845,-216.586)">
            <g transform="matrix(1,-0,-0,0.586936,725,127.122)">
              <path
                d="M2591.75,353.697L2585,358.197L2578.25,353.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M2585,311.581L2585,358.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P5.arrow.8" transform="matrix(0.75,0,0,0.5,482.5,135)">
            <path
              d="M2410,270L2450,270L2450,530L2410,530"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: '4.71px',
                strokeMiterlimit: 1,
                strokeDasharray: '4.71,4.71',
              }}
            />
          </g>
          <g id="P5.arrow.4" transform="matrix(0.666667,0,0,0.1,713.333,243)">
            <g transform="matrix(1.5,-0,-0,10,-1250,-2430)">
              <path
                d="M2493.7,263.25L2498.2,270L2493.7,276.75"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M2440,335L2480,335L2480,270L2498.2,270"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
        </g>
        <g
          id="P5.F32"
          transform="matrix(0.99842,0,0,1,2431.03,602.053)"
          onClick={redirectToForm}
          style={{ cursor: 'pointer' }}
        >
          <g id="P5.F32.box" transform="matrix(0.807476,0,0,1.4353,-587.053,288.171)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['32']?.statusId || 0, !formStatuses['32'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2437.24,-620.234)">
              <path
                d="M2150.44,963.573L2150,963.88L2149.54,963.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2150,964L2150,1036C2150,1038.21 2148.21,1040 2146,1040L1984,1040C1981.79,1040 1980,1038.21 1980,1036L1980,964C1980,961.792 1981.79,960 1984,960L2146,960C2148.17,960 2149.93,961.728 2150,963.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.F32.Status" transform="matrix(1.04914,0,0,0.99842,-617.908,265.071)">
            <g id="P5.F32.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P5.F32.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['32'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F32.body" transform="matrix(1,0,0,1,-615.064,244.288)">
            <text
              x="77.775px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Is'}
              <tspan x="91.228px 99.533px " y="133.659px 133.659px ">
                {'su'}
              </tspan>
              {'e Def'}
              <tspan
                x="148.127px 157.174px 166.783px 172.002px "
                y="133.659px 133.659px 133.659px 133.659px "
              >
                {'ault'}
              </tspan>
            </text>
            <g transform="matrix(16,0,0,16,153.119,149.659)" />
            <text
              x="102.853px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Notice'}
            </text>
          </g>
          <g id="P5.F32.subheader" transform="matrix(1,0,0,1,-563.685,278.181)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 13'}
            </text>
          </g>
        </g>
        <g id="P5.opens.trade" transform="matrix(0.918087,0,0,1,2742.31,708.635)">
          <g transform="matrix(1.17301,0,0,1.16667,-3944.13,-833.635)">
            <ellipse
              cx={3105}
              cy={810}
              rx={65}
              ry={60}
              style={{
                // fill: "rgb(229,228,220)",
                fill: formStatuses['31']?.statusId === 2 ? colorCode(2) : 'rgb(229,228,220)',
              }}
            />
          </g>
          <g transform="matrix(1,0,0,1,-429.009,-29.5002)">
            <text
              x="106.635px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'OPEN'}
            </text>
            <text
              x="112.65px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'FOR'}
            </text>
            <g transform="matrix(16,0,0,16,152.939,165.659)" />
            <text
              x="103.033px"
              y="165.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'TRADE'}
            </text>
          </g>
        </g>
        <g
          id="P5.F31"
          transform="matrix(0.99842,0,0,1,2905.05,681.333)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P5.F31.box" transform="matrix(0.807476,0,0,1.4353,-541.11,-131.109)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['31'].statusId || 0, !formStatuses['31'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-3082.11,-383.351)">
              <path
                d="M2670.33,623.573L2669.89,623.88L2669.43,623.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2669.89,624L2669.89,696C2669.89,698.208 2668.1,700 2665.89,700L2503.89,700C2501.68,700 2499.89,698.208 2499.89,696L2499.89,624C2499.89,621.792 2501.68,620 2503.89,620L2665.89,620C2668.05,620 2669.82,621.728 2669.89,623.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.F31.status" transform="matrix(1.04914,0,0,0.99842,-571.853,-154.209)">
            <g id="P5.F31.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P5.F31.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['31'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F31.body" transform="matrix(1.03154,0,0,1,-573.207,-157.938)">
            <g transform="matrix(16,0,0,16,197.041,133.659)" />
            <text
              x="58.932px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Hoar'}
              <tspan x="95.502px 105.182px " y="133.659px 133.659px ">
                {'di'}
              </tspan>
              {'ng Remo'}
              <tspan x="174.541px 182.619px 191.666px " y="133.659px 133.659px 133.659px ">
                {'val'}
              </tspan>
            </text>
          </g>
        </g>
        <g
          id="P5.F30"
          transform="matrix(0.918087,0,0,1,2499.39,872.148)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P5.F30.box" transform="matrix(0.87813,0,0,1.4353,-146.479,-451.924)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['30'].statusId || 0, !formStatuses['30'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-3082.24,-292.777)">
              <path
                d="M2670.44,493.573L2670,493.88L2669.54,493.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2670,494L2670,566C2670,568.208 2668.21,570 2666,570L2504,570C2501.79,570 2500,568.208 2500,566L2500,494C2500,491.792 2501.79,490 2504,490L2666,490C2668.17,490 2669.93,491.728 2670,493.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.F30.status" transform="matrix(1.14094,0,0,0.99842,-180.035,-475.024)">
            <g id="P5.F30.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P5.F30.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['30'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F30.subheader" transform="matrix(1,0,0,1,-170.513,-461.917)">
            <g transform="matrix(12,0,0,12,149.777,133.659)" />
            <text
              x="106.195px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 19'}
            </text>
          </g>
          <g id="P5.F30.body" transform="matrix(1,0,0,1,-163.057,-480.518)">
            <g transform="matrix(16,0,0,16,202.209,133.659)" />
            <text
              x="53.764px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'P'}
              <tspan x="63.287px 72.529px " y="133.659px 133.659px ">
                {'er'}
              </tspan>
              {'mis'}
              <tspan x="106.209px " y="133.659px ">
                {'s'}
              </tspan>
              {'ion to T'}
              <tspan x="168.131px 174.24px 183.287px " y="133.659px 133.659px 133.659px ">
                {'rad'}
              </tspan>
              {'e'}
            </text>
          </g>
        </g>
        <g
          id="P5.F29"
          transform="matrix(0.918087,0,0,1,2754.12,721.229)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P5.F29.box" transform="matrix(0.87813,0,0,1.4353,-423.941,-431.005)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['29']?.statusId || 0, !formStatuses['29']?.isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-3082.24,-202.204)">
              <path
                d="M2670.44,363.573L2670,363.88L2669.54,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2670,364L2670,436C2670,438.208 2668.21,440 2666,440L2504,440C2501.79,440 2500,438.208 2500,436L2500,364C2500,361.792 2501.79,360 2504,360L2666,360C2668.17,360 2669.93,361.728 2670,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.F29.status" transform="matrix(1.14094,0,0,0.99842,-457.497,-454.105)">
            <g id="P5.F29.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P5.F29.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['29'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F29.body" transform="matrix(1,0,0,1,-442.747,-450.921)">
            <g transform="matrix(16,0,0,16,204.17,133.659)" />
            <text
              x="51.803px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'T'}
              <tspan x="59.014px 68.256px " y="133.659px 133.659px ">
                {'en'}
              </tspan>
              {'ant Mer'}
              <tspan x="134.982px 144.037px " y="133.659px 133.659px ">
                {'ch'}
              </tspan>
              {'andis'}
              <tspan x="194.928px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
          </g>
        </g>
        <g
          id="P5.F28"
          transform="matrix(0.918087,0,0,1,2499.82,673.095)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P5.F28.box" transform="matrix(0.87813,0,0,1.4353,-146.955,-512.871)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['28'].statusId || 0, !formStatuses['28'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-3082.24,-111.631)">
              <path
                d="M2670.44,233.573L2670,233.88L2669.54,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2670,234L2670,306C2670,308.208 2668.21,310 2666,310L2504,310C2501.79,310 2500,308.208 2500,306L2500,234C2500,231.792 2501.79,230 2504,230L2666,230C2668.17,230 2669.93,231.728 2670,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.-F28.status" transform="matrix(1.14094,0,0,0.99842,-180.51,-535.971)">
            <g id="P5.F28.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P5.F28.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['28'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F28.subheader" transform="matrix(1,0,0,1,-166.16,-522.864)">
            <g transform="matrix(12,0,0,12,149.777,133.659)" />
            <text
              x="106.195px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 18'}
            </text>
          </g>
          <g id="P5.F28.body" transform="matrix(1,0,0,1,-166.159,-552.91)">
            <text
              x="90.424px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Clo'}
              <tspan
                x="116.439px 124.744px 133.986px 140.416px 149.666px "
                y="133.659px 133.659px 133.659px 133.659px 133.659px "
              >
                {'se-ou'}
              </tspan>
              {'t'}
            </text>
            <g transform="matrix(16,0,0,16,171.639,149.659)" />
            <text
              x="84.334px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Documents'}
            </text>
          </g>
        </g>
        <g
          id="P5.F27"
          transform="matrix(0.99842,0,0,1,2672.81,495.633)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P5.F27.box" transform="matrix(0.807476,0,0,1.4353,-568.799,-205.409)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['27'].statusId || 0, !formStatuses['27'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2759.74,-202.204)">
              <path
                d="M2410.44,363.573L2410,363.88L2409.54,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2410,364L2410,436C2410,438.208 2408.21,440 2406,440L2244,440C2241.79,440 2240,438.208 2240,436L2240,364C2240,361.792 2241.79,360 2244,360L2406,360C2408.17,360 2409.93,361.728 2410,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.F27.status" transform="matrix(1.04914,0,0,0.99842,-599.654,-228.509)">
            <g id="P1.-F24.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P1.-F24.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['27'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F27.body" transform="matrix(1,0,0,1,-596.958,-248.238)">
            <text
              x="91.295px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'MEP Final'}
            </text>
            <g transform="matrix(16,0,0,16,161.916,149.659)" />
            <text
              x="94.057px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Snag Lis'}
              <tspan x="155.721px " y="149.659px ">
                {'t'}
              </tspan>
            </text>
          </g>
          <g id="P5.F27.subheader" transform="matrix(1,0,0,1,-549.288,-215.396)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 17'}
            </text>
          </g>
        </g>
        <g
          id="P5.F26"
          transform="matrix(0.99842,0,0,1,2489.7,423.724)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P5.F26.box" transform="matrix(0.807476,0,0,1.4353,-385.407,-263.5)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['26'].statusId || 0, !formStatuses['26'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2759.74,-111.631)">
              <path
                d="M2410.44,233.573L2410,233.88L2409.54,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2410,234L2410,306C2410,308.208 2408.21,310 2406,310L2244,310C2241.79,310 2240,308.208 2240,306L2240,234C2240,231.792 2241.79,230 2244,230L2406,230C2408.17,230 2409.93,231.728 2410,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.-F26.status" transform="matrix(1.04914,0,0,0.99842,-416.262,-286.6)">
            <g id="P5.-F26.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P5.-F26.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['26'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F26.body" transform="matrix(1,0,0,1,-413.418,-307.383)">
            <text
              x="106.193px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'AR'}
              <tspan x="126.467px 137.857px " y="133.659px 133.659px ">
                {'CH'}
              </tspan>
            </text>
            <g transform="matrix(16,0,0,16,182.201,149.659)" />
            <text
              x="73.771px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Final Snag Lis'}
              <tspan x="176.006px " y="149.659px ">
                {'t'}
              </tspan>
            </text>
          </g>
          <g id="P5.F26.subheader" transform="matrix(1,0,0,1,-365.978,-273.493)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 16'}
            </text>
          </g>
        </g>
        <g
          id="P5.F25"
          transform="matrix(0.918087,0,0,1,2221.77,384.744)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P5.F25.box" transform="matrix(0.87813,0,0,1.4353,-410.484,-224.52)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['25'].statusId || 0, !formStatuses['25'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2437.24,-111.631)">
              <path
                d="M2150.44,233.573L2150,233.88L2149.54,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2150,234L2150,306C2150,308.208 2148.21,310 2146,310L1984,310C1981.79,310 1980,308.208 1980,306L1980,234C1980,231.792 1981.79,230 1984,230L2146,230C2148.17,230 2149.93,231.728 2150,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.-F25.status" transform="matrix(1.14094,0,0,0.99842,-444.039,-247.62)">
            <g id="P5.-F25.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P5.-F25.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['25'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P5.F25.subheader" transform="matrix(1,0,0,1,-429.473,-270.559)">
            <text
              x="92.611px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Authori'}
              <tspan x="148.846px " y="133.659px ">
                {'t'}
              </tspan>
              {'y'}
            </text>
            <text
              x="83.369px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Completion'}
            </text>
            <g transform="matrix(16,0,0,16,120.826,165.659)" />
            <g transform="matrix(16,0,0,16,126.795,165.659)" />
            <g transform="matrix(16,0,0,16,173.061,165.659)" />
            <text
              x="82.912px"
              y="165.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Certi\uFB01c'}
              <tspan x="140.35px " y="165.659px ">
                {'a'}
              </tspan>
              {'tes'}
            </text>
          </g>
        </g>
        <g id="P5.header">
          <g id="P5.subheader.3.box" transform="matrix(1.18559,0,0,1.44243,2317.8,39.8773)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P5.subheader.2.box" transform="matrix(1.18559,0,0,1.44956,2057.8,39.5307)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.062,104.352 226.181,104.352L22.13,104.352C20.25,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.25,48.614 22.13,48.614L226.181,48.614C228.062,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P5.subheader.1.box" transform="matrix(1.18559,0,0,1.44243,1797.8,40.2748)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P5.subheader.3.label" transform="matrix(0.99842,0,0,1,2255.23,26.2002)">
            <g transform="matrix(16,0,0,16,269.085,133.659)" />
            <text
              x="151.257px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'SHOP OPENING'}
            </text>
          </g>
          <g id="P5.subheader.2.label" transform="matrix(1.0042,0,0,1,1990.81,10.3408)">
            <text
              x="132.382px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'FINAL INSPE'}
              <tspan x="225.46px 236.609px 245.101px " y="133.659px 133.659px 133.659px ">
                {'CTI'}
              </tspan>
              {'ON &'}
            </text>
            <text
              x="117.656px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'HANDO'}
              <tspan x="174.367px 184.507px " y="149.659px 149.659px ">
                {'VE'}
              </tspan>
              {'R T'}
              <tspan x="215.64px 227.335px " y="149.659px 149.659px ">
                {'O '}
              </tspan>
              {'FM/ MALL'}
            </text>
            <g transform="matrix(16,0,0,16,259.058,165.659)" />
            <text
              x="161.285px"
              y="165.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'OPERA'}
              <tspan x="212.074px 220.566px " y="165.659px 165.659px ">
                {'TI'}
              </tspan>
              {'ONS'}
            </text>
          </g>
          <g id="P5.subheader.1.label" transform="matrix(0.99842,0,0,1,1740.24,21.5908)">
            <g transform="matrix(16,0,0,16,253.913,133.659)" />
            <text
              x="166.429px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'A'}
              <tspan x="176.288px 187.874px " y="133.659px 133.659px ">
                {'UT'}
              </tspan>
              {'HORITY'}
            </text>
          </g>
          <g id="P5.header.box" transform="matrix(3.65161,0,0,1.03198,1751.63,-7.68876)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 229.236,104.352 228.801,104.352L19.511,104.352C19.076,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 19.076,48.614 19.511,48.614L228.801,48.614C229.236,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'rgb(236,187,74)',
              }}
            />
            <g transform="matrix(0.273852,-0,-0,0.96901,-512.549,7.45049)">
              <path
                d="M2710.44,44.927L2710,45.236L2709.54,44.945"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M2710,45.356L2710,97.124C2710,98.711 2708.71,100 2707.12,100L1942.88,100C1941.29,100 1940,98.711 1940,97.124L1940,45.356C1940,43.769 1941.29,42.48 1942.88,42.48L2707.12,42.48C2708.67,42.48 2709.93,43.704 2710,45.236"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P5.header.label" transform="matrix(1,0,0,1,2106,-54.1591)">
            <g transform="matrix(20,0,0,20,239.264,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 20,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'5. Clo'}
              <tspan
                x="113.209px 123.59px 135.143px 143.18px "
                y="133.659px 133.659px 133.659px 133.659px "
              >
                {'se-O'}
              </tspan>
              {'ut Phas'}
              <tspan x="227.711px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
          </g>
        </g>
      </g>
      <g id="Phase.4" transform="matrix(1,0,0,1,40,1.7053e-13)">
        <g
          id="P4.group.highlight"
          transform="matrix(2.51345,-3.69141e-16,1.22535e-17,18.6589,1302.94,-877.088)"
        >
          <path
            d="M229.589,49.04L229.589,103.925C229.589,104.161 228.171,104.352 226.426,104.352L21.886,104.352C20.14,104.352 18.723,104.161 18.723,103.925L18.723,49.04C18.723,48.805 20.14,48.614 21.886,48.614L226.426,48.614C228.171,48.614 229.589,48.805 229.589,49.04Z"
            style={{
              fill: 'rgb(240,239,235)',
            }}
          />
        </g>
        <g id="P4.connectors">
          <g id="P4.arrow.7" transform="matrix(1,0,0,1,-40,-1.7053e-13)">
            <path
              d="M1531.75,353.697L1525,358.197L1518.25,353.697"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
              }}
            />
            <path
              d="M1525,310L1525,358.197"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
          <g id="P4.arrow.1" transform="matrix(1,0,0,1,-40,130)">
            <g transform="matrix(1,-0,-0,1,-2.27374e-13,-130)">
              <path
                d="M1531.75,483.697L1525,488.197L1518.25,483.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M1525,440L1525,488.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P4.arrow.6" transform="matrix(0.888889,0,0,0.928571,148.889,28.5714)">
            <g transform="matrix(1.125,-0,-0,1.07692,-212.5,-30.7692)">
              <path
                d="M1693.7,263.25L1698.2,270L1693.7,276.75"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M1610,400L1640,400L1640,270L1698.2,270"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P4.arrow.4" transform="matrix(2,0,0,1,-1510,-130)">
            <g transform="matrix(0.5,-0,-0,1,735,130)">
              <path
                d="M1923.7,263.25L1928.2,270L1923.7,276.75"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M1870,270L1928.2,270"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
        </g>
        <g
          id="P4.F32"
          transform="matrix(0.99842,0,0,1,1686.03,602.053)"
          onClick={redirectToForm}
          style={{ cursor: 'pointer' }}
        >
          <g id="P4.F32.box" transform="matrix(0.807476,0,0,1.4353,-41.1907,288.171)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['32']?.statusId || 0, !formStatuses['32'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2089.93,-620.234)">
              <path
                d="M1870.44,963.573L1870,963.88L1869.54,963.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1870,964L1870,1036C1870,1038.21 1868.21,1040 1866,1040L1704,1040C1701.79,1040 1700,1038.21 1700,1036L1700,964C1700,961.792 1701.79,960 1704,960L1866,960C1868.17,960 1869.93,961.728 1870,963.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P4.F32.status" transform="matrix(1.04914,0,0,0.99842,-72.046,265.071)">
            <g id="P4.F32.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P4.F32.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['32'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P4.F32.body" transform="matrix(1,0,0,1,-69.2014,244.803)">
            <text
              x="77.775px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Is'}
              <tspan x="91.228px 99.533px " y="133.659px 133.659px ">
                {'su'}
              </tspan>
              {'e Def'}
              <tspan
                x="148.127px 157.174px 166.783px 172.002px "
                y="133.659px 133.659px 133.659px 133.659px "
              >
                {'ault'}
              </tspan>
            </text>
            <g transform="matrix(16,0,0,16,153.119,149.659)" />
            <text
              x="102.853px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Notice'}
            </text>
          </g>
          <g id="P4.F32.subheader" transform="matrix(1,0,0,1,-21.7446,278.181)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 13'}
            </text>
          </g>
        </g>
        <g
          id="P4.F24"
          transform="matrix(0.99842,0,0,1,1951.69,631.753)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P4.F24.box" transform="matrix(0.807476,0,0,1.4353,-307.267,-211.529)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['24'].statusId || 0, !formStatuses['24'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2089.93,-292.777)">
              <path
                d="M1870.44,493.573L1870,493.88L1869.54,493.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1870,494L1870,566C1870,568.208 1868.21,570 1866,570L1704,570C1701.79,570 1700,568.208 1700,566L1700,494C1700,491.792 1701.79,490 1704,490L1866,490C1868.17,490 1869.93,491.728 1870,493.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P4.F24.status" transform="matrix(1.04914,0,0,0.99842,-338.122,-234.629)">
            <g id="P4.F24.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P4.F24.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['24'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P4.F24.body" transform="matrix(1,0,0,1,-333.014,-255.412)">
            <text
              x="64.049px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'AR'}
              <tspan x="84.322px 95.713px " y="133.659px 133.659px ">
                {'CH'}
              </tspan>
              {' Inspection'}
            </text>
            <g transform="matrix(16,0,0,16,153.666,149.659)" />
            <text
              x="102.307px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Report'}
            </text>
          </g>
          <g id="P4.F24.subheader" transform="matrix(1,0,0,1,-286.332,-233.521)">
            <g transform="matrix(12,0,0,12,102.328,145.659)" />
            <text
              x="58.746px"
              y="145.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 15'}
            </text>
          </g>
        </g>
        <g
          id="P4.F23"
          transform="matrix(0.99842,0,0,1,1941.69,530.535)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P4.F23.box" transform="matrix(0.807476,0,0,1.4353,-297.251,-240.311)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['23'].statusId || 0, !formStatuses['23'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2089.93,-202.204)">
              <path
                d="M1870.44,363.573L1870,363.88L1869.54,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1870,364L1870,436C1870,438.208 1868.21,440 1866,440L1704,440C1701.79,440 1700,438.208 1700,436L1700,364C1700,361.792 1701.79,360 1704,360L1866,360C1868.17,360 1869.93,361.728 1870,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P1.F23.status" transform="matrix(1.04914,0,0,0.99842,-328.106,-263.411)">
            <g id="P1.F23.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P1.F23.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['23'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P4.F23.body" transform="matrix(1,0,0,1,-325.094,-284.194)">
            <text
              x="69.436px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'MEP Inspection'}
            </text>
            <g transform="matrix(16,0,0,16,153.666,149.659)" />
            <text
              x="102.307px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Report'}
            </text>
          </g>
          <g id="P4.F23.subheader" transform="matrix(1,0,0,1,-284.086,-250.298)">
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 14'}
            </text>
          </g>
        </g>
        <g
          id="P4.F22"
          transform="matrix(0.918087,0,0,1,1958.02,385.097)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P4.F22.box" transform="matrix(0.87813,0,0,1.4353,-341.052,-224.873)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['22'].statusId || 0, !formStatuses['22'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-2089.93,-111.631)">
              <path
                d="M1870.44,233.573L1870,233.88L1869.54,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1870,234L1870,306C1870,308.208 1868.21,310 1866,310L1704,310C1701.79,310 1700,308.208 1700,306L1700,234C1700,231.792 1701.79,230 1704,230L1866,230C1868.17,230 1869.93,231.728 1870,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P4.F22.status" transform="matrix(1.14094,0,0,0.99842,-374.607,-247.973)">
            <g id="P4.F22.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P4.F22.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['22'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P4.F22.body" transform="matrix(1,0,0,1,-360.076,-268.022)">
            <text
              x="95.154px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'S'}
              <tspan
                x="105.248px 114.49px 121.162px 129.482px "
                y="133.659px 133.659px 133.659px 133.659px "
              >
                {'ervi'}
              </tspan>
              {'ces'}
            </text>
            <g transform="matrix(16,0,0,16,204.986,149.659)" />
            <text
              x="50.986px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Connection Reques'}
              <tspan x="198.791px " y="149.659px ">
                {'t'}
              </tspan>
            </text>
          </g>
          <g id="P4.F22.subheader" transform="matrix(1,0,0,1,-312.822,-234.86)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 12'}
            </text>
          </g>
        </g>
        <g
          id="P4.F21"
          transform="matrix(0.99842,0,0,1,1801.03,457.053)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P4.-F21.box" transform="matrix(0.807476,0,0,1.4353,-416.784,-36.8292)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['21'].statusId || 0, !formStatuses['21'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1767.43,-292.777)">
              <path
                d="M1610.44,493.573L1610,493.88L1609.54,493.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1610,494L1610,566C1610,568.208 1608.21,570 1606,570L1444,570C1441.79,570 1440,568.208 1440,566L1440,494C1440,491.792 1441.79,490 1444,490L1606,490C1608.17,490 1609.93,491.728 1610,493.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P4.F21.status" transform="matrix(1.04914,0,0,0.99842,-447.639,-59.929)">
            <g id="P4.F21.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P4.F21.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['21'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P4.F21.body" transform="matrix(1,0,0,1,-444.795,-79.5092)">
            <text
              x="69.85px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Ceiling Clo'}
              <tspan
                x="152.693px 160.998px 170.607px 176.881px "
                y="133.659px 133.659px 133.659px 133.659px "
              >
                {'sure'}
              </tspan>
            </text>
            <g transform="matrix(16,0,0,16,195.811,149.659)" />
            <text
              x="60.162px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Inspection Report'}
            </text>
          </g>
          <g id="P4.F21.subheader" transform="matrix(1,0,0,1,-396.629,-46.8159)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 11'}
            </text>
          </g>
        </g>
        <g
          id="P4.F20"
          transform="matrix(0.99842,0,0,1,1801.03,327.053)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P4.F20.box" transform="matrix(0.807476,0,0,1.4353,-416.784,-36.8292)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['20'].statusId || 0, !formStatuses['20'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1767.43,-202.204)">
              <path
                d="M1610.44,363.573L1610,363.88L1609.54,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1610,364L1610,436C1610,438.208 1608.21,440 1606,440L1444,440C1441.79,440 1440,438.208 1440,436L1440,364C1440,361.792 1441.79,360 1444,360L1606,360C1608.17,360 1609.93,361.728 1610,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P4.F20.Status" transform="matrix(1.04914,0,0,0.99842,-447.639,-59.929)">
            <g id="P4.F20.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P4.F20.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['20'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P4.F20.subheader" transform="matrix(1,0,0,0.99842,-425.668,-70.5012)">
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Civil Defens'}
              <tspan x="150.199px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
            <g transform="matrix(16,0,0,16,126.492,149.659)" />
            <text
              x="91.696px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'NOC'}
            </text>
          </g>
        </g>
        <g
          id="P4.F19"
          transform="matrix(0.99842,0,0,1,1684.6,390.634)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P4.F19.box" transform="matrix(0.807476,0,0,1.4353,-300.171,-230.41)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['19'].statusId || 0, !formStatuses['19'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1767.43,-111.631)">
              <path
                d="M1610.44,233.573L1610,233.88L1609.54,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1610,234L1610,306C1610,308.208 1608.21,310 1606,310L1444,310C1441.79,310 1440,308.208 1440,306L1440,234C1440,231.792 1441.79,230 1444,230L1606,230C1608.17,230 1609.93,231.728 1610,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P4.F19.Status" transform="matrix(1.04914,0,0,0.99842,-331.026,-253.51)">
            <g id="P4.F19.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P4.F19.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['19'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P4.F19.body" transform="matrix(1,0,0,1,-327.455,-264.293)">
            <g transform="matrix(16,0,0,16,190.201,133.659)" />
            <text
              x="65.771px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'W'}
              <tspan x="80.686px 90.092px " y="133.659px 133.659px ">
                {'or'}
              </tspan>
              {'k Inspection'}
            </text>
          </g>
          <g id="P4.F19.header" transform="matrix(1,0,0,1,-280.693,-244.293)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 10'}
            </text>
          </g>
        </g>
        <g id="P4.header">
          <g id="subhdr.7" transform="matrix(1.18559,0,0,1.44243,1597.8,39.8773)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g transform="matrix(0.99842,0,0,1,1540.2,13.7973)">
            <text
              x="125.531px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'TES'}
              <tspan x="153.015px 161.507px " y="133.659px 133.659px ">
                {'TI'}
              </tspan>
              {'NG & TE'}
              <tspan x="225.015px 236.406px " y="133.659px 133.659px ">
                {'CH'}
              </tspan>
              {'NIC'}
              <tspan x="276.421px 286.601px " y="133.659px 133.659px ">
                {'AL'}
              </tspan>
            </text>
            <g transform="matrix(16,0,0,16,257.238,149.659)" />
            <text
              x="163.105px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'INSPE'}
              <tspan x="209.042px 220.191px 228.683px " y="149.659px 149.659px 149.659px ">
                {'CTI'}
              </tspan>
              {'ON'}
            </text>
          </g>
          <g id="subhdr.6" transform="matrix(1.18559,0,0,1.44243,1337.8,39.8773)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g transform="matrix(0.99842,0,0,1,1269.64,21.7895)">
            <g transform="matrix(16,0,0,16,264.535,133.659)" />
            <text
              x="155.808px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'FIT OUT W'}
              <tspan x="231.675px 243.371px " y="133.659px 133.659px ">
                {'OR'}
              </tspan>
              {'K'}
            </text>
          </g>
          <g id="Header.Box.4" transform="matrix(2.4186,0,0,1.09289,1314.72,-13.1301)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 229.025,104.352 228.329,104.352L19.982,104.352C19.287,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 19.287,48.614 19.982,48.614L228.329,48.614C229.025,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'rgb(236,187,74)',
              }}
            />
            <g transform="matrix(0.413462,-0,-0,0.915002,-560.124,12.0141)">
              <path
                d="M1910.44,42.617L1910,42.926L1909.54,42.634"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1910,43.046L1910,97.869C1910,99.55 1908.63,100.915 1906.95,100.915L1403.05,100.915C1401.37,100.915 1400,99.55 1400,97.869L1400,43.046C1400,41.365 1401.37,40 1403.05,40L1906.95,40C1908.6,40 1909.93,41.3 1910,42.926"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g transform="matrix(1,0,0,1,1475.11,-53.6592)">
            <g transform="matrix(20,0,0,20,221.295,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 20,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'4. Deliv'}
              <tspan
                x="129.391px 140.944px 149.283px 159.684px 163.746px 176.051px "
                y="133.659px 133.659px 133.659px 133.659px 133.659px 133.659px "
              >
                {'ery Ph'}
              </tspan>
              {'as'}
              <tspan x="209.742px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
          </g>
        </g>
      </g>
      <g id="Phase.3" transform="matrix(1,0,0,1,100,-2.27374e-13)">
        <g
          id="P3.phase.highlight"
          transform="matrix(2.51345,-3.69141e-16,1.22535e-17,18.6589,702.941,-877.088)"
        >
          <path
            d="M229.589,49.324L229.589,103.641C229.589,104.033 227.227,104.352 224.317,104.352L23.995,104.352C21.085,104.352 18.723,104.033 18.723,103.641L18.723,49.324C18.723,48.932 21.085,48.614 23.995,48.614L224.317,48.614C227.227,48.614 229.589,48.932 229.589,49.324Z"
            style={{
              fill: 'rgb(240,239,235)',
            }}
          />
        </g>
        <g id="P3.connectors">
          <g id="P3.arrow.3" transform="matrix(1,1.42109e-15,1.42109e-15,1.25,-315.274,-260)">
            <g transform="matrix(1,-1.13687e-15,-1.13687e-15,0.8,215.274,208)">
              <path
                d="M991.476,483.697L984.726,488.197L977.976,483.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M984.726,440L984.726,488.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P3.arrow.2" transform="matrix(1,0,0,1.25,-308.188,-240)">
            <g transform="matrix(1,-0,-0,0.8,208.188,192)">
              <path
                d="M991.75,353.697L985,358.197L978.25,353.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M985,310L985,358.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P3.arrow.9" transform="matrix(0.666667,0,0,0.5,256.667,135)">
            <g transform="matrix(1.5,-0,-0,2,-535,-270)">
              <path
                d="M1153.7,263.25L1158.2,270L1153.7,276.75"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M1070,530L1100,530L1100,270L1158.2,270"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P3.arrow.1" transform="matrix(1,0,0,1,-100,2.27374e-13)">
            <path
              d="M1383.7,263.25L1388.2,270L1383.7,276.75"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
              }}
            />
            <path
              d="M1330,270L1388.2,270"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
          <g id="P2.arrow.1" transform="matrix(1,0,0,1,440,-260)">
            <path
              d="M790,660L820,660L820,530"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
        </g>
        <g
          id="P3.F18"
          transform="matrix(1,0,0,1,475,-610)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P3.F18.box" transform="matrix(0.8062,0,0,1.4353,569.906,890.224)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['18'].statusId || 0, !formStatuses['18'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1420.13,-195.237)">
              <path
                d="M1330.44,353.573L1330,353.88L1329.54,353.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1330,354L1330,426C1330,428.208 1328.21,430 1326,430L1164,430C1161.79,430 1160,428.208 1160,426L1160,354C1160,351.792 1161.79,350 1164,350L1326,350C1328.17,350 1329.93,351.728 1330,353.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P3.F18.status" transform="matrix(1.04748,0,0,0.99842,539.099,867.124)">
            <g id="P3.F18.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P3.F18.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['18'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P3.F18.header" transform="matrix(1.04748,0,0,1,569.826,853.63)">
            <text
              x="65.715px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Hoar'}
              <tspan x="102.285px 111.965px " y="133.659px 133.659px ">
                {'di'}
              </tspan>
              {'ng'}
            </text>
            <g transform="matrix(16,0,0,16,144.317,149.659)" />
            <text
              x="56.278px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Ins'}
              <tspan x="79.332px 85.528px " y="149.659px 149.659px ">
                {'ta'}
              </tspan>
              {'ll'}
              <tspan x="105.488px " y="149.659px ">
                {'a'}
              </tspan>
              {'tion'}
            </text>
          </g>
        </g>
        <g
          id="P3.F17"
          transform="matrix(0.99842,0,0,1,1412.7,389.409)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P3.F17.box" transform="matrix(0.807476,0,0,1.4353,-368.375,-229.185)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['17'].statusId || 0, !formStatuses['17'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1420.13,-111.631)">
              <path
                d="M1330.44,233.573L1330,233.88L1329.54,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1330,234L1330,306C1330,308.208 1328.21,310 1326,310L1164,310C1161.79,310 1160,308.208 1160,306L1160,234C1160,231.792 1161.79,230 1164,230L1326,230C1328.17,230 1329.93,231.728 1330,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P3.F17.status" transform="matrix(1.04914,0,0,0.99842,-399.23,-252.285)">
            <g id="P3.F17.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P3.F17.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['17'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P3.F17.body" transform="matrix(1,0,0,1,-391.378,-269.225)">
            <text
              x="71.025px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'NOC for T'}
              <tspan x="141.26px 150.502px " y="133.659px 133.659px ">
                {'en'}
              </tspan>
              {'ant'}
            </text>
            <g transform="matrix(16,0,0,16,174.842,149.659)" />
            <text
              x="81.131px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Mobilization'}
            </text>
          </g>
          <g id="P3.F17.subheader" transform="matrix(1,0,0,1,-348.847,-239.178)">
            <g transform="matrix(12,0,0,12,102.539,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 9a'}
            </text>
          </g>
        </g>
        <g
          id="P3.F16"
          transform="matrix(0.99842,0,0,1,901.233,654.961)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P3.F16.box" transform="matrix(0.807476,0,0,1.4353,-116.512,-234.737)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['16'].statusId || 0, !formStatuses['16'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1097.63,-292.777)">
              <path
                d="M1070.44,493.573L1070,493.88L1069.54,493.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1070,494L1070,566C1070,568.208 1068.21,570 1066,570L904,570C901.792,570 900,568.208 900,566L900,494C900,491.792 901.792,490 904,490L1066,490C1068.17,490 1069.93,491.728 1070,493.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P3.F16.status" transform="matrix(1.04914,0,0,0.99842,-147.367,-257.837)">
            <g id="P3.F16.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P3.F16.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['16'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P3.F16.body" transform="matrix(1,0,0,1,-118.898,-274.776)">
            <text
              x="43.001px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Joint Inspection'}
            </text>
            <g transform="matrix(16,0,0,16,169.036,149.659)" />
            <text
              x="37.443px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'for Site Handover'}
            </text>
          </g>
          <g id="P3.F16.subheader" transform="matrix(1,0,0,1,-97.1763,-244.729)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 08'}
            </text>
          </g>
        </g>
        <g
          id="P3.F15"
          transform="matrix(0.99842,0,0,1,1049.17,434.83)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P3.F15.box" transform="matrix(0.807476,0,0,1.4353,-264.817,-144.606)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['15'].statusId || 0, !formStatuses['15'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1097.46,-202.204)">
              <path
                d="M1070.31,363.573L1069.86,363.88L1069.41,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1069.86,364L1069.86,436C1069.86,438.208 1068.07,440 1065.86,440L903.863,440C901.656,440 899.863,438.208 899.863,436L899.863,364C899.863,361.792 901.656,360 903.863,360L1065.86,360C1068.03,360 1069.8,361.728 1069.86,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P3.F15.status" transform="matrix(1.04914,0,0,0.99842,-295.672,-167.705)">
            <g id="P3.F15.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P3.F15.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['15'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P3.F15.body" transform="matrix(1,0,0,1,-281.584,-188.489)">
            <text
              x="54.322px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'P'}
              <tspan x="64.165px 70.439px 79.681px " y="133.659px 133.659px 133.659px ">
                {'re-'}
              </tspan>
              {'Mobilization'}
            </text>
            <text
              x="63.466px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Requir'}
              <tspan x="113.325px 122.568px " y="149.659px 149.659px ">
                {'em'}
              </tspan>
              {'ents'}
            </text>
          </g>
          <g id="P3.F15.subheader" transform="matrix(1,0,0,1,-245.789,-158.594)">
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form'}
            </text>
            <g transform="matrix(12,0,0,12,103.141,133.659)" />
            <text
              x="90.321px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'09'}
            </text>
          </g>
        </g>
        <g
          id="P3.F14"
          transform="matrix(0.99842,0,0,1,966.72,390.242)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P3.F14.box" transform="matrix(0.807476,0,0,1.4353,-182.24,-230.018)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['14'].statusId || 0, !formStatuses['14'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-1097.46,-111.631)">
              <path
                d="M1070.31,233.573L1069.86,233.88L1069.41,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1069.86,234L1069.86,306C1069.86,308.208 1068.07,310 1065.86,310L903.863,310C901.656,310 899.863,308.208 899.863,306L899.863,234C899.863,231.792 901.656,230 903.863,230L1065.86,230C1068.03,230 1069.8,231.728 1069.86,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P3.F15.status1" transform="matrix(1.04914,0,0,0.99842,-213.095,-253.118)">
            <g id="P3.F15.status.box1" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P3.F15.status.text1" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['14'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P3.F14.header" transform="matrix(1,0,0,1,-209.968,-263.901)">
            <text
              x="77.591px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Civil Defens'}
              <tspan x="169.044px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
            <g transform="matrix(16,0,0,16,159.145,149.659)" />
            <text
              x="96.731px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Dr'}
              <tspan x="114.364px 123.333px " y="149.659px 149.659px ">
                {'aw'}
              </tspan>
              {'ing'}
            </text>
          </g>
        </g>
        <g id="P3.header">
          <g id="P3.subheader.2.box" transform="matrix(1.18559,0,0,1.44243,997.802,39.8773)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P3.subheader.2.label" transform="matrix(0.99842,0,0,1,935.442,21.7973)">
            <g transform="matrix(16,0,0,16,282.953,133.659)" />
            <text
              x="137.39px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'SITE MOBILIZ'}
              <tspan x="236.523px 245.906px 254.398px " y="133.659px 133.659px 133.659px ">
                {'ATI'}
              </tspan>
              {'ON'}
            </text>
          </g>
          <g id="P3.subheader.1.box" transform="matrix(1.18559,0,0,1.44243,737.802,39.4799)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P3.subheader.1.label" transform="matrix(0.99842,0,0,1,674.74,6.99705)">
            <text
              x="111.683px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'A'}
              <tspan x="121.542px 133.128px " y="133.659px 133.659px ">
                {'UT'}
              </tspan>
              {'HORITY APPLIC'}
              <tspan x="257.191px 266.574px 275.066px " y="133.659px 133.659px 133.659px ">
                {'ATI'}
              </tspan>
              {'ON,'}
            </text>
            <text
              x="139.644px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'UNIT HANDO'}
              <tspan x="236.542px 246.683px " y="149.659px 149.659px ">
                {'VE'}
              </tspan>
              {'R &'}
            </text>
            <g transform="matrix(16,0,0,16,282.8,165.659)" />
            <text
              x="137.542px"
              y="165.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'PRE-MOBILIZ'}
              <tspan x="236.371px 245.753px 254.246px " y="165.659px 165.659px 165.659px ">
                {'ATI'}
              </tspan>
              {'ON'}
            </text>
          </g>
          <g id="P3.header..box" transform="matrix(2.4186,0,0,1.07648,714.717,-12.332)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 229.033,104.352 228.348,104.352L19.963,104.352C19.279,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 19.279,48.614 19.963,48.614L228.348,48.614C229.033,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'rgb(236,187,74)',
              }}
            />
            <g transform="matrix(0.413462,-0,-0,0.928956,-336.855,11.4559)">
              <path
                d="M1370.44,42.571L1370,42.88L1369.54,42.589"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M1370,43L1370,97C1370,98.656 1368.66,100 1367,100L863,100C861.344,100 860,98.656 860,97L860,43C860,41.344 861.344,40 863,40L1367,40C1368.62,40 1369.93,41.28 1370,42.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P3.header.label" transform="matrix(1,0,0,1,850.892,-57.0479)">
            <g transform="matrix(20,0,0,20,259.44,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 20,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'3. Mobilization P'}
              <tspan x="214.196px " y="133.659px ">
                {'h'}
              </tspan>
              {'as'}
              <tspan x="247.887px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
          </g>
        </g>
      </g>
      <g id="phase.2" transform="matrix(1,0,0,1,30,3.41061e-13)">
        <g
          id="P2.phase.highlight"
          transform="matrix(2.51345,-3.69141e-16,1.22535e-17,18.6589,232.941,-877.088)"
        >
          <path
            d="M229.589,49.132L229.589,103.834C229.589,104.119 227.866,104.352 225.744,104.352L22.567,104.352C20.446,104.352 18.723,104.119 18.723,103.834L18.723,49.132C18.723,48.846 20.446,48.614 22.567,48.614L225.744,48.614C227.866,48.614 229.589,48.846 229.589,49.132Z"
            style={{
              fill: 'rgb(240,239,235)',
            }}
          />
        </g>
        <g id="P2.connectors">
          <g id="P2.arrow.9" transform="matrix(1,0,0,1,-30,-3.41061e-13)">
            <path
              d="M790,660L820,660L820,530"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
          <g id="P2.arrow.8" transform="matrix(-3.81639e-16,1,-1,-3.81639e-16,685.433,-234.998)">
            <g transform="matrix(-3.81639e-16,-1,1,-3.81639e-16,234.998,715.433)">
              <path
                d="M451.75,353.697L445,358.197L438.25,353.697"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M445,310L445,358.197"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P2.arrow.7" transform="matrix(1,0,0,1,-30,-3.41061e-13)">
            <path
              d="M893.697,263.25L898.197,270L893.697,276.75"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
              }}
            />
            <path
              d="M790,270L898.197,270"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
          <g id="P2.arrow.6" transform="matrix(0.666667,0,0,0.928571,153.333,28.5714)">
            <g transform="matrix(1.5,-0,-0,1.07692,-275,-30.7692)">
              <path
                d="M613.697,263.25L618.197,270L613.697,276.75"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M530,400L560,400L560,270L618.197,270"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P2.arrow.5" transform="matrix(0.666667,0,0,1,153.333,-1.13687e-13)">
            <path
              d="M520,530L565,530L565,400"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: '3.53px',
                strokeMiterlimit: 1,
                strokeDasharray: '3.53,3.53',
              }}
            />
          </g>
          <g id="P2.arrow.4" transform="matrix(1,0,0,1,-20,-1.13687e-13)">
            <g transform="matrix(1,-0,-0,1,-10,-2.27374e-13)">
              <path
                d="M613.697,393.25L618.197,400L613.697,406.75"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M590,270L590,400L618.197,400"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P2.arrow.3" transform="matrix(1,0,0,1,-30,-3.41061e-13)">
            <path
              d="M790,400L820,400L820,270"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
          <g id="P2.arrow.2" transform="matrix(1,0,0,1,-30,-3.41061e-13)">
            <path
              d="M790,530L820,530L820,400"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
          <g id="P2.arrow.11" transform="matrix(1,0,0,1,-29.9513,130)">
            <path
              d="M790,660L820,660L820,530"
              style={{
                fill: 'none',
                stroke: 'rgb(133,133,133)',
                strokeWidth: 3,
                strokeMiterlimit: 1,
                strokeDasharray: '3,3',
              }}
            />
          </g>
        </g>
        <g
          id="P2.F13"
          transform="matrix(1,0,0,1,0,-210)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F13.box" transform="matrix(0.8062,0,0,1.4353,574.906,890.224)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['13'].statusId || 0, !formStatuses['13'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-750.317,-473.924)">
              <path
                d="M790.444,753.573L789.998,753.88L789.544,753.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M790,754L790,826C790,828.208 788.208,830 786,830L624,830C621.792,830 620,828.208 620,826L620,754C620,751.792 621.792,750 624,750L786,750C788.167,750 789.935,751.728 789.998,753.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.F13.status" transform="matrix(1.04748,0,0,0.99842,544.099,867.124)">
            <g id="P2.F13.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F13.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['13'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F13.header" transform="matrix(1.04748,0,0,1,570.076,852.31)">
            <text
              x="65.715px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Hoar'}
              <tspan x="102.285px 111.965px " y="133.659px 133.659px ">
                {'di'}
              </tspan>
              {'ng'}
            </text>
            <g transform="matrix(16,0,0,16,137.5,149.659)" />
            <text
              x="66.344px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Gr'}
              <tspan x="83.914px 92.961px " y="149.659px 149.659px ">
                {'ap'}
              </tspan>
              {'hic'}
              <tspan x="125.789px " y="149.659px ">
                {'s'}
              </tspan>
            </text>
          </g>
        </g>
        <g
          id="P2.F12"
          transform="matrix(1.04748,0,0,1,555.712,487.378)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F12.box" transform="matrix(0.769656,0,0,1.4353,18.3703,62.8458)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['12'].statusId || 0, !formStatuses['12'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-750.377,-383.351)">
              <path
                d="M790.492,623.573L790.047,623.88L789.593,623.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M790.049,624L790.049,696C790.049,698.208 788.256,700 786.049,700L624.049,700C621.841,700 620.049,698.208 620.049,696L620.049,624C620.049,621.792 621.841,620 624.049,620L786.049,620C788.216,620 789.983,621.728 790.047,623.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.F12.status" transform="matrix(1,0,0,0.99842,-11.0398,39.7459)">
            <g id="P2.F12.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F12.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['12'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F12.body" transform="matrix(1,0,0,1,-14.2654,18.9626)">
            <text
              x="90.99px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Nominate'}
            </text>
            <g transform="matrix(16,0,0,16,169.365,149.659)" />
            <text
              x="86.607px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Contr'}
              <tspan x="129.311px 138.357px " y="149.659px 149.659px ">
                {'ac'}
              </tspan>
              {'tor'}
            </text>
          </g>
          <g id="P2.F12.header" transform="matrix(1,0,0,1,33.1325,48.9626)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Form 02'}
            </text>
          </g>
        </g>
        <g
          id="P2.F11"
          transform="matrix(0.99842,0,0,1,643.691,717.105)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F11.box" transform="matrix(0.807476,0,0,1.4353,-68.8938,-296.881)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['11'].statusId || 0, !formStatuses['11'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-750.317,-292.777)">
              <path
                d="M790.444,493.573L789.998,493.88L789.544,493.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M790,494L790,566C790,568.208 788.208,570 786,570L624,570C621.792,570 620,568.208 620,566L620,494C620,491.792 621.792,490 624,490L786,490C788.167,490 789.935,491.728 789.998,493.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.F11.status" transform="matrix(1.04914,0,0,0.99842,-99.7491,-319.981)">
            <g id="P2.F11.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F11.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['11'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F11.header" transform="matrix(1,0,0,1,-59.4497,-330.764)">
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Material'}
            </text>
            <g transform="matrix(16,0,0,16,119.203,149.659)" />
            <text
              x="61.563px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Sample'}
            </text>
          </g>
        </g>
        <g
          id="P2.F10"
          transform="matrix(0.99842,0,0,1,643.691,587.105)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F10.box" transform="matrix(0.807476,0,0,1.4353,-68.8938,-296.881)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['10'].statusId || 0, !formStatuses['10'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-750.317,-202.204)">
              <path
                d="M790.444,363.573L789.998,363.88L789.544,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M790,364L790,436C790,438.208 788.208,440 786,440L624,440C621.792,440 620,438.208 620,436L620,364C620,361.792 621.792,360 624,360L786,360C788.167,360 789.935,361.728 789.998,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.F10.status" transform="matrix(1.04914,0,0,0.99842,-99.7491,-319.981)">
            <g id="P2.F10.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F10.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['10'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F10.body" transform="matrix(1,0,0,1,-94.0621,-330.764)">
            <g transform="matrix(16,0,0,16,196.693,133.659)" />
            <text
              x="59.279px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'MEP Detail Design'}
            </text>
          </g>
          <g id="P2.F10.header" transform="matrix(1,0,0,1,-49.4654,-310.869)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 06'}
            </text>
          </g>
        </g>
        <g
          id="P2.F9"
          transform="matrix(0.99842,0,0,1,569.32,457.673)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F9.box" transform="matrix(0.807476,0,0,1.4353,5.5939,-297.449)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['9'].statusId || 0, !formStatuses['9'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-750.317,-111.631)">
              <path
                d="M790.444,233.573L789.998,233.88L789.544,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M790,234L790,306C790,308.208 788.208,310 786,310L624,310C621.792,310 620,308.208 620,306L620,234C620,231.792 621.792,230 624,230L786,230C788.167,230 789.935,231.728 789.998,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.F9.status" transform="matrix(1.04914,0,0,0.99842,-25.2614,-320.548)">
            <g id="P2.F9.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F9.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['9'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F9.body" transform="matrix(1,0,0,1,-18.9767,-331.332)">
            <g transform="matrix(16,0,0,16,202.08,133.659)" />
            <text
              x="53.893px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'AR'}
              <tspan x="74.166px 85.557px " y="133.659px 133.659px ">
                {'CH'}
              </tspan>
              {' Detail Design'}
            </text>
          </g>
          <g id="P2.F9.header" transform="matrix(1,0,0,1,27.7056,-311.437)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 05'}
            </text>
          </g>
        </g>
        <g
          id="P2.F8"
          transform="matrix(0.99842,0,0,1,289.568,426.253)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F8.box" transform="matrix(0.807476,0,0,1.4353,25.3778,-6.02924)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['8'].statusId || 0, !formStatuses['8'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-427.816,-292.777)">
              <path
                d="M530.444,493.573L529.998,493.88L529.544,493.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M530,494L530,566C530,568.208 528.208,570 526,570L364,570C361.792,570 360,568.208 360,566L360,494C360,491.792 361.792,490 364,490L526,490C528.167,490 529.935,491.728 529.998,493.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.F8.status" transform="matrix(1.04914,0,0,0.99842,-5.47751,-29.1291)">
            <g id="P2.F8.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F8.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['8'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F8.body" transform="matrix(1,0,0,1,-2.00016,-43.9437)">
            <text
              x="66.842px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'T'}
              <tspan x="74.053px 83.295px " y="133.659px 133.659px ">
                {'en'}
              </tspan>
              {'ant V'}
              <tspan x="130.248px 139.295px " y="133.659px 133.659px ">
                {'ar'}
              </tspan>
              {'ia'}
              <tspan x="159.271px " y="133.659px ">
                {'t'}
              </tspan>
              {'ion'}
            </text>
          </g>
          <g id="P2.F8.header" transform="matrix(1,0,0,1,44.8473,-26.0218)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {'Form 07'}
            </text>
          </g>
        </g>
        <g
          id="P2.F7"
          transform="matrix(0.99842,0,0,1,294.324,394.028)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F7.box" transform="matrix(0.807476,0,0,1.4353,20.6138,-103.804)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['7'].statusId || 0, !formStatuses['7'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-427.816,-202.204)">
              <path
                d="M530.444,363.573L529.998,363.88L529.544,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M530,364L530,436C530,438.208 528.208,440 526,440L364,440C361.792,440 360,438.208 360,436L360,364C360,361.792 361.792,360 364,360L526,360C528.167,360 529.935,361.728 529.998,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.F7.status" transform="matrix(1.04914,0,0,0.99842,-10.2415,-126.904)">
            <g id="P2.F7.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F7.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['7'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F7.header" transform="matrix(1,0,0,1,-7.01417,-137.688)">
            <text
              x="68.049px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              {'Concept Design'}
            </text>
          </g>
          <g id="P2.F7.subheader" transform="matrix(1,0,0,0.99842,39.5348,-119.59)">
            <g transform="matrix(12.019,0,0,12.019,102.397,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: '12.019px',
              }}
            >
              {'Form 04'}
            </text>
          </g>
        </g>
        <g
          id="P2.F6"
          transform="matrix(1.04748,0,0,1,293.663,97.3782)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P2.F6.box" transform="matrix(0.769656,0,0,1.4353,18.3703,62.8458)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['6'].statusId || 0, !formStatuses['6'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-425.336,-111.631)">
              <path
                d="M528.444,233.573L527.998,233.88L527.544,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M528,234L528,306C528,308.208 526.208,310 524,310L362,310C359.792,310 358,308.208 358,306L358,234C358,231.792 359.792,230 362,230L524,230C526.167,230 527.935,231.728 527.998,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                  strokeDasharray: '0.2,0.2',
                }}
              />
            </g>
          </g>
          <g id="P2.F6.status" transform="matrix(1,0,0,0.99842,-11.0398,39.7459)">
            <g id="P2.F6.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P2.F6.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['6'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P2.F6.header" transform="matrix(0.978355,0,0,1,-10.3247,28.9626)">
            <g transform="matrix(16,0,0,16,200.475,133.659)" />
            <text
              x="55.498px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Nominate Designer'}
            </text>
          </g>
          <g id="P2.F6.subheader" transform="matrix(1,0,0,1,31.8988,46.8494)">
            <g transform="matrix(12,0,0,12,102.328,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Form 02'}
            </text>
          </g>
        </g>
        <g id="P2.header">
          <g id="P2.subheader.2.box" transform="matrix(1.18559,0,0,1.44243,527.802,39.8773)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P2.subheader.2.label" transform="matrix(0.99842,0,0,1,463.634,13.5986)">
            <text
              x="135.542px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'MEP & AR'}
              <tspan x="206.183px 217.574px " y="133.659px 133.659px ">
                {'CH'}
              </tspan>
              {' DET'}
              <tspan x="261.261px 271.441px " y="133.659px 133.659px ">
                {'AI'}
              </tspan>
              {'L'}
            </text>
            <g transform="matrix(16,0,0,16,239.71,149.659)" />
            <text
              x="180.632px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'DESIGN'}
            </text>
          </g>
          <g id="P2.subheader.1.box" transform="matrix(1.18559,0,0,1.44243,267.802,39.4799)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.069,104.352 226.198,104.352L22.114,104.352C20.242,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.242,48.614 22.114,48.614L226.198,48.614C228.069,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.51px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P2.subheader.1.label" transform="matrix(0.99842,0,0,1,205.375,21.5986)">
            <text
              x="142.097px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'CONCEPT DESIGN'}
            </text>
          </g>
          <g id="P2.header.box" transform="matrix(2.4186,0,0,1.0484,244.717,-9.40187)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 229.047,104.352 228.381,104.352L19.931,104.352C19.264,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 19.264,48.614 19.931,48.614L228.381,48.614C229.047,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'rgb(236,187,74)',
              }}
            />
            <g transform="matrix(0.413462,-0,-0,0.953837,-113.585,8.96785)">
              <path
                d="M830.441,44.058L829.998,44.367L829.542,44.076"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M830,44.487L830,97.078C830,98.691 828.691,100 827.078,100L322.922,100C321.309,100 320,98.691 320,97.078L320,44.487C320,42.874 321.309,41.565 322.922,41.565L827.078,41.565C828.651,41.565 829.934,42.81 829.998,44.367"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P2.header.label" transform="matrix(1,0,0,1,376.903,-57.3408)">
            <g transform="matrix(20,0,0,20,207.379,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 20,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'2. Design P'}
              <tspan x="162.135px " y="133.659px ">
                {'h'}
              </tspan>
              {'as'}
              <tspan x="195.826px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
          </g>
        </g>
      </g>
      <g id="phase.1">
        <g
          id="P1.phase.highlight"
          transform="matrix(1.28044,-3.69141e-16,6.24236e-18,18.6589,6.0264,-877.088)"
        >
          <path
            d="M229.589,49.338L229.589,103.628C229.589,104.027 224.864,104.352 219.045,104.352L29.266,104.352C23.447,104.352 18.723,104.027 18.723,103.628L18.723,49.338C18.723,48.938 23.447,48.614 29.266,48.614L219.045,48.614C224.864,48.614 229.589,48.938 229.589,49.338Z"
            style={{
              fill: 'rgb(240,239,235)',
            }}
          />
        </g>
        <g id="P1.connectors">
          <g id="P1.arrow.1" transform="matrix(1,2.70683e-15,3.78956e-15,1.66667,20,-680)">
            <g transform="matrix(1,-1.6241e-15,-2.27374e-15,0.6,-20,408)">
              <path
                d="M158.25,576.303L165,571.803L171.75,576.303"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M165,620L165,571.803"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P1.arrow.2" transform="matrix(1,0,0,1.66667,20,-626.667)">
            <g transform="matrix(1,-0,-0,0.6,-20,376)">
              <path
                d="M158.25,446.303L165,441.803L171.75,446.303"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M165,490L165,441.803"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P1.arrow.5" transform="matrix(1,0,0,1.66667,19.9582,-206.667)">
            <g transform="matrix(1,-0,-0,0.6,-19.9582,124)">
              <path
                d="M158.208,316.303L164.958,311.803L171.708,316.303"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M164.958,360L164.958,311.803"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P1.arrow.6" transform="matrix(1.1,0,0,1,-3,2.27374e-13)">
            <g transform="matrix(0.909091,-0,-0,1,2.72727,-2.27374e-13)">
              <path
                d="M353.697,263.25L358.197,270L353.697,276.75"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M250,270L358.197,270"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
          <g id="P1.arrow.11" transform="matrix(1,3.78956e-15,3.78956e-15,2.33333,20,-1050)">
            <g transform="matrix(1,-1.6241e-15,-1.6241e-15,0.428571,-20,450)">
              <path
                d="M158.25,706.303L165,701.803L171.75,706.303"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                }}
              />
              <path
                d="M165,770L165,701.803"
                style={{
                  fill: 'none',
                  stroke: 'rgb(133,133,133)',
                  strokeWidth: 3,
                  strokeMiterlimit: 1,
                  strokeDasharray: '3,3',
                }}
              />
            </g>
          </g>
        </g>
        <g
          id="P1.F5"
          transform="matrix(1.04748,0,0,1,40.663,467.378)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P1.F5.box" transform="matrix(0.769656,0,0,1.4353,23.1436,-307.154)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['5']?.statusId || 0, !formStatuses['5'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-80.508,-111.631)">
              <path
                d="M250.444,233.573L249.998,233.88L249.544,233.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M250,234L250,306C250,308.208 248.208,310 246,310L84,310C81.792,310 80,308.208 80,306L80,234C80,231.792 81.792,230 84,230L246,230C248.167,230 249.935,231.728 249.998,233.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P1.F5.status" transform="matrix(1,0,0,0.99842,-5.93827,-330.254)">
            <g id="P1.F5.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P1.F5.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['5'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P1.F5.header" transform="matrix(1,0,0,1,-8.77273,-341.037)">
            <text
              x="73.928px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Minutes of the'}
            </text>
            <g transform="matrix(16,0,0,16,158.541,149.659)" />
            <text
              x="97.432px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Meeting'}
            </text>
          </g>
        </g>
        <g
          id="P1.F4"
          transform="matrix(1.04748,0,0,1,35.663,357.378)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P1.F4.box" transform="matrix(0.769656,0,0,1.4353,27.917,-67.1542)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(formStatuses['4']?.statusId || 0, !formStatuses['4'].isActive),
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-80.508,-202.204)">
              <path
                d="M250.444,363.573L249.998,363.88L249.544,363.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M250,364L250,436C250,438.208 248.208,440 246,440L84,440C81.792,440 80,438.208 80,436L80,364C80,361.792 81.792,360 84,360L246,360C248.167,360 249.935,361.728 249.998,363.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P1.F4.subheader" transform="matrix(1,0,0,1,42.2798,-81.0374)">
            <g transform="matrix(1.00158,0,0,1,-0.0929667,0)">
              <text
                x="58.746px"
                y="133.659px"
                style={{
                  fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  fill: 'rgb(57,58,57)',
                }}
              >
                {'Form'}
              </text>
            </g>
            <g transform="matrix(1.00158,0,0,1,-0.143005,0)">
              <text
                x="90.365px"
                y="133.659px"
                style={{
                  fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  fill: 'rgb(57,58,57)',
                }}
              >
                {'02'}
              </text>
            </g>
          </g>
          <g id="P1.F4.status" transform="matrix(1,0,0,0.99842,-1.16492,-90.2541)">
            <g id="P1.F4.status.box" transform="matrix(2.87084,0,0,1.52646,-454.18,-1124.34)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P1.F4.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['4'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g id="P1.F4.header" transform="matrix(1,0,0,1,-4.11663,-110.303)">
            <text
              x="73.982px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'T'}
              <tspan x="81.193px 90.436px " y="133.659px 133.659px ">
                {'en'}
              </tspan>
              {'ant'}
            </text>
            <text
              x="127.318px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'P'}
              <tspan x="137.162px 143.436px 152.842px " y="133.659px 133.659px 133.659px ">
                {'roj'}
              </tspan>
              {'ect'}
            </text>
            <g transform="matrix(16,0,0,16,193.752,149.659)" />
            <text
              x="62.221px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'T'}
              <tspan x="69.432px 78.674px " y="149.659px 149.659px ">
                {'ea'}
              </tspan>
              {'m Nomination'}
            </text>
          </g>
        </g>
        <g
          id="P1.F3"
          transform="matrix(0.99842,0,0,1,40.5082,579.827)"
          style={{ cursor: 'pointer' }}
          onClick={redirectToForm}
        >
          <g id="P1.F3.box" transform="matrix(0.807476,0,0,1.4353,24.4359,-159.603)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(
                  Number(formStatuses['3'].statusId) || 0,
                  !formStatuses['3'].isActive
                ),
              }}
            />
          </g>
          <g id="P1.F3.status" transform="matrix(1.04914,0,0,0.99842,-4.8529,-182.303)">
            <g id="P1.F3.status.box" transform="matrix(2.87084,0,0,1.52646,-455.673,-1124.74)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P1.F3.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {
                    STATUSNAMES[
                      (formStatuses['3'].statusId?.toString() || '7') as keyof typeof STATUSNAMES
                    ]
                  }
                </text>
              </g>
            </g>
          </g>
          <g
            id="P1.F3.header"
            transform="matrix(1,0,0,1,3.0167,-189.627)"
            style={{ fill: colorCode(2) }}
          >
            <g transform="matrix(16,0,0,16,107.387,133.659)">
              <path
                d="M0.084,-0L0.084,-0.34L0.006,-0.34L0.006,-0.478L0.084,-0.478L0.084,-0.482C0.084,-0.516 0.088,-0.545 0.095,-0.568C0.103,-0.591 0.115,-0.609 0.132,-0.622C0.15,-0.635 0.173,-0.644 0.202,-0.649C0.232,-0.655 0.269,-0.657 0.313,-0.657L0.358,-0.657L0.358,-0.531L0.316,-0.531C0.296,-0.531 0.283,-0.528 0.276,-0.521C0.269,-0.515 0.266,-0.501 0.266,-0.481L0.266,-0.478L0.359,-0.478L0.359,-0.34L0.266,-0.34L0.266,-0L0.084,-0ZM0.457,-0L0.457,-0.34L0.379,-0.34L0.379,-0.478L0.457,-0.478L0.457,-0.482C0.457,-0.516 0.461,-0.545 0.468,-0.568C0.476,-0.591 0.488,-0.609 0.505,-0.622C0.523,-0.635 0.546,-0.644 0.575,-0.649C0.605,-0.655 0.642,-0.657 0.686,-0.657L0.731,-0.657L0.731,-0.531L0.689,-0.531C0.669,-0.531 0.656,-0.528 0.649,-0.521C0.642,-0.515 0.639,-0.501 0.639,-0.481L0.639,-0.478L0.732,-0.478L0.732,-0.34L0.639,-0.34L0.639,-0L0.457,-0Z"
                style={{
                  fill: 'rgb(57,58,57)',
                  fillRule: 'nonzero',
                }}
              />
            </g>
            <g transform="matrix(16,0,0,16,107.387,133.659)" />
            <g transform="matrix(16,0,0,16,113.356,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'K'}
              <tspan x="69.34px " y="133.659px ">
                {'i'}
              </tspan>
              {'ck O'}
              <tspan x="119.324px " y="133.659px " />
              {'Meeting'}
            </text>
            <g transform="matrix(16,0,0,16,142.758,149.659)" />
            <text
              x="99.672px"
              y="149.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Invite'}
            </text>
          </g>
        </g>
        <g
          id="P1.F2"
          transform="matrix(1.04748,0,0,0.99842,35.663,527.525)"
          style={{ cursor: 'pointer' }}
          onClick={() =>
            offlineMode ? setOfflineUploadOpen(2) : router.push(`/forms/form03/${id}/create`)
          }
        >
          <g
            id="P1.F2.box"
            transform="matrix(0.769656,0,0,1.43757,27.917,22.7354)"
            style={{ cursor: 'pointer' }}
          >
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 227.366,104.352 224.627,104.352L23.685,104.352C20.946,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.946,48.614 23.685,48.614L224.627,48.614C227.366,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: colorCode(2),
                cursor: 'pointer',
              }}
            />
            <g transform="matrix(1.24039,-0,-0,0.696717,-80.508,-383.351)">
              <path
                d="M250.444,623.573L249.998,623.88L249.544,623.587"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                }}
              />
              <path
                d="M250,624L250,696C250,698.208 248.208,700 246,700L84,700C81.792,700 80,698.208 80,696L80,624C80,621.792 81.792,620 84,620L246,620C248.167,620 249.935,621.728 249.998,623.88"
                style={{
                  fill: 'none',
                  stroke: 'rgb(219,219,219)',
                  strokeWidth: '0.2px',
                  strokeMiterlimit: 2,
                }}
              />
            </g>
          </g>
          <g id="P1.F2.status">
            <g id="P1.F2.status.box" transform="matrix(2.87084,0,0,1.52646,-455.673,-1124.74)">
              <path
                d="M230,836.877L230,847.375C230,848.825 229.404,850 228.67,850C220.997,850 182.471,850 174.798,850C174.064,850 173.468,848.825 173.468,847.375C173.468,843.546 173.468,836.877 173.468,836.877L230,836.877Z"
                style={{
                  fill: 'rgb(210,208,194)',
                }}
              />
            </g>
            <g id="P1.F2.status.text" transform="matrix(0.959553,0,0,1.00158,0.173955,32.1532)">
              <g transform="matrix(1.00158,0,0,1,-0.174448,0)">
                <g transform="matrix(10,0,0,10,145.681,133.659)" />
                <text
                  x="110.235px"
                  y="133.659px"
                  style={{
                    fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                    fontWeight: 900,
                    fontSize: 10,
                    fill: 'rgb(57,58,57)',
                  }}
                >
                  {/* {"S"}
                <tspan
                  x="116.295px 121.105px 126.97px 132.278px "
                  y="133.659px 133.659px 133.659px 133.659px "
                >
                  {"TATU"}
                </tspan>
                {"S"} */}
                  Approved
                </text>
              </g>
            </g>
          </g>
          <g id="P1.F2.body" transform="matrix(1,0,0,1,-2.62083,-0.23853)" fill="black">
            <g transform="matrix(16.0253,0,0,16.0253,192.972,133.659)" />
            <text
              x="63.001px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: '16.025px',
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Fit-'}
              <tspan x="89.042px 98.307px " y="133.659px 133.659px ">
                {'ou'}
              </tspan>
              {'t Miles'}
              <tspan x="158.55px 164.677px 174.098px " y="133.659px 133.659px 133.659px ">
                {'ton'}
              </tspan>
              {'e'}
            </text>
          </g>
        </g>
        <g
          id="P1.F1"
          transform="matrix(1,0,0,1,-113.953,-26.4126)"
          style={{ cursor: 'pointer' }}
          onClick={() => router.push(FORMFLOW['1'].link(id, true))}
        >
          <g id="P1.F1.circle" transform="matrix(1.34541,0,0,1.33786,152.406,-288.306)">
            <ellipse
              cx={94.058}
              cy={863.108}
              rx={52.029}
              ry={52.322}
              style={{
                fill: colorCode(2),
                cursor: 'pointer',
              }}
            />
          </g>
          <g id="P1.F1.subheader" transform="matrix(1,0,0,1,35.2315,42.4003)">
            <g transform="matrix(12,0,0,12,256.319,861.012)" />
            <text
              x="230.52px"
              y="861.012px"
              style={{
                fontFamily: "'Aptos-Bold', 'Aptos', sans-serif",
                fontWeight: 700,
                fontSize: 12,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'P'}
              <tspan x="237.675px 243.739px " y="861.012px 861.012px ">
                {'TL'}
              </tspan>
              {'F'}
            </text>
          </g>
          <g id="P1.F1.header" transform="matrix(1,0,0,1,-10.1664,-9.75595)">
            <text
              x="254.063px"
              y="861.012px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'Receiv'}
              <tspan x="304.836px 314.078px " y="861.012px 861.012px ">
                {'ed'}
              </tspan>
            </text>
            <text
              x="245.938px"
              y="877.012px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'P'}
              <tspan
                x="255.781px 262.055px 271.461px 281.133px 290.383px 298.688px "
                y="877.012px 877.012px 877.012px 877.012px 877.012px 877.012px "
              >
                {'roposa'}
              </tspan>
              {'l to'}
            </text>
            <g transform="matrix(16,0,0,16,331.981,893.012)" />
            <text
              x="245.84px"
              y="893.012px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'L'}
              <tspan
                x="254.207px 263.449px 272.496px 280.801px "
                y="893.012px 893.012px 893.012px 893.012px "
              >
                {'ease'}
              </tspan>
              {' Form'}
            </text>
          </g>
        </g>
        <g id="P1.header">
          <g id="P1.subheader.box" transform="matrix(1.18559,0,0,1.39081,17.8022,44.8672)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.124,104.352 226.32,104.352L21.992,104.352C20.188,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 20.188,48.614 21.992,48.614L226.32,48.614C228.124,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'white',
                stroke: 'rgb(167,168,167)',
                strokeWidth: '1.55px',
                strokeMiterlimit: 2,
              }}
            />
          </g>
          <g id="P1.subheader.label" transform="matrix(0.992707,0,0,1,25.7696,24.2774)">
            <g transform="matrix(16,0,0,16,201.184,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 16,
                fill: 'rgb(204,126,73)',
              }}
            >
              {'KICK OFF MEETING'}
            </text>
          </g>
          <g id="P1.header.box" transform="matrix(1.18559,0,0,1.09289,17.8022,-14.0451)">
            <path
              d="M229.589,51.401L229.589,101.565C229.589,103.103 228.438,104.352 227.02,104.352L21.292,104.352C19.874,104.352 18.723,103.103 18.723,101.565L18.723,51.401C18.723,49.863 19.874,48.614 21.292,48.614L227.02,48.614C228.438,48.614 229.589,49.863 229.589,51.401Z"
              style={{
                fill: 'rgb(236,187,74)',
              }}
            />
          </g>
          <g id="P1.header.label" transform="matrix(1,0,0,1,10.8533,-57.5054)">
            <g transform="matrix(20,0,0,20,228.658,133.659)" />
            <text
              x="58.746px"
              y="133.659px"
              style={{
                fontFamily: "'Aptos-Black', 'Aptos', sans-serif",
                fontWeight: 900,
                fontSize: 20,
                fill: 'rgb(57,58,57)',
              }}
            >
              {'1. Initiation P'}
              <tspan x="183.414px " y="133.659px ">
                {'h'}
              </tspan>
              {'as'}
              <tspan x="217.106px " y="133.659px ">
                {'e'}
              </tspan>
            </text>
          </g>
        </g>
      </g>
    </>
  );
};
export default SvgComponent;
