import * as React from "react"
import {memo, useEffect, useRef, useState} from "react";
import { ReactSVGPanZoom, UncontrolledReactSVGPanZoom, pan } from 'react-svg-pan-zoom';

import Box from '@mui/material/Box';
import Card from "@mui/material/Card"
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";

import { paths } from 'src/routes/paths';
import {useRouter} from "src/routes/hooks";

import { SvgFormId } from "src/types/rddFlow";
import {Iconify} from "../../components/iconify";

type Props = {
  parentHeight: number | undefined;
  parentWidth: number | undefined;
  panX: number;
  panY: number;
  zoomLevel: number;
}

function RddFlow({parentHeight, parentWidth, panX, panY, zoomLevel}: Props) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const Viewer = useRef<ReactSVGPanZoom>(null);

  const handleMouseOver = (event: React.MouseEvent<SVGGElement, MouseEvent>) => {
    setHoveredId(event.currentTarget.id);
  };

  const handleMouseOut = () => {
    setHoveredId(null);
  };

  const handleClick = (event: React.MouseEvent<SVGGElement, MouseEvent>) => {
    // alert(`Clicked on SVG object with ID: ${event.currentTarget.id}`);
    router.push(paths.form.formKOM.new('test'));
  };

  useEffect(
    () => {
      if (Viewer.current) {
        Viewer.current.pan(panX, panY);
      }
    }, [panX, panY]
  )

 return (
   <>
       { parentWidth || parentHeight ? (
         <UncontrolledReactSVGPanZoom
     ref={Viewer}
     width={parentWidth || 0}
     height={(parentHeight || 100) - 100}
     background="#fff"
     tool="auto"
     detectAutoPan={false}
     toolbarProps={{
       position: 'none'
     }}
   >

   <Box
     component="svg"
     width="100%"
     height="100%"
     viewBox="0 0 3016 968"
     preserveAspectRatio="none"
     xmlSpace="preserve"
     xmlns="http://www.w3.org/2000/svg"
   >
     <defs>
       <filter id="highlight" x="-20%" y="-20%" width="140%" height="140%">
         <feDropShadow dx="1" dy="1" stdDeviation="4" floodColor="rgba(0, 0, 0, 0.5)"/>
       </filter>
     </defs>
     <g id="P5.closeout.doc" transform="matrix(0.99842,0,0,1,2856.59,306.397)">
       <g transform="matrix(0.812176,0,0,1.55317,-97.7169,-116.202)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.246,104.352 208.737,104.352L39.574,104.352C28.066,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 28.066,48.614 39.574,48.614L208.737,48.614C220.246,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.23321,-0,-0,0.643846,-3402.46,-122.457)">
           <path
             d="M2945.65,282.188L2945.2,282.49L2944.75,282.191"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2945.2,282.61L2945.2,335.363C2945.2,344.695 2937.62,352.271 2928.29,352.271L2791.12,352.271C2781.79,352.271 2774.21,344.695 2774.21,335.363L2774.21,282.61C2774.21,273.278 2781.79,265.702 2791.12,265.702L2928.29,265.702C2937.58,265.702 2945.13,273.213 2945.2,282.49"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-125.143,-133.902)">
         <text
           x="67.458px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Close-out Documents
         </text>
         <g transform="matrix(12,0,0,12,201.186,145.659)"/>
         <text
           x="54.786px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Issued to Mall Operations
         </text>
       </g>
     </g>
     <g
       id="P5.reinspection.req"
       transform="matrix(0.99842,0,0,1,2447.38,830.316)"
     >
       <g transform="matrix(1.03815,0,0,0.667807,-55.0672,29.8194)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 226.446,104.352 222.575,104.352L25.737,104.352C21.866,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 21.866,48.614 25.737,48.614L222.575,48.614C226.446,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(0.964772,-0,-0,1.49744,-2308.12,-1288)">
           <path
             d="M2630.82,899.447L2630.37,899.75L2629.92,899.454"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2630.37,899.87L2630.37,922.552C2630.37,926.565 2627.11,929.822 2623.1,929.822L2419.08,929.822C2415.06,929.822 2411.81,926.565 2411.81,922.552L2411.81,899.87C2411.81,895.858 2415.06,892.601 2419.08,892.601L2623.1,892.601C2627.07,892.601 2630.31,895.793 2630.37,899.75"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-53.9624,-55.668)">
         <text
           x="54.444px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Unit Handed Over to Mall
         </text>
         <g transform="matrix(12,0,0,12,222.738,145.659)"/>
         <text
           x="33.234px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Operations & Hoar
           <tspan x="140.514px 148.074px " y="145.659px 145.659px ">
             di
           </tspan>
           ng Removed
         </text>
       </g>
     </g>
     <g id="P5.opens.trade" transform="matrix(0.918087,0,0,1,2720.31,712.675)">
       <g transform="matrix(0.843664,0,0,2.13835,60.3484,-63.1511)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 216.122,104.352 199.535,104.352L48.777,104.352C32.19,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 32.19,48.614 48.777,48.614L199.535,48.614C216.122,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.29106,-0,-0,0.46765,-3583.62,-303.75)">
           <path
             d="M2953.99,776.336L2953.54,776.637L2953.09,776.338"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2953.55,776.757L2953.55,849.386C2953.55,862.233 2943.11,872.664 2930.27,872.664L2813.5,872.664C2800.65,872.664 2790.22,862.233 2790.22,849.386L2790.22,776.757C2790.22,763.909 2800.65,753.478 2813.5,753.478L2930.27,753.478C2943.07,753.478 2953.48,763.844 2953.54,776.637"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,37.367,-35.307)">
         <text
           x="72.504px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 14,
           }}
         >
           TENANT OPENS
         </text>
         <g transform="matrix(14,0,0,14,168.033,147.659)"/>
         <text
           x="87.939px"
           y="147.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 14,
           }}
         >
           FOR TRADE
         </text>
       </g>
     </g>
     <g id="P5.form19" transform="matrix(0.918087,0,0,1,2477.39,876.188)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.973466,0,0,2.37111,-86.4426,-244.434)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 216.647,104.352 200.707,104.352L47.605,104.352C31.665,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 31.665,48.614 47.605,48.614L200.707,48.614C216.647,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.11891,-0,-0,0.421744,-2683.18,-266.439)">
           <path
             d="M2603.66,772.414L2603.21,772.716L2602.76,772.417"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2603.21,772.836L2603.21,853.37C2603.21,867.616 2591.65,879.182 2577.4,879.182L2440.57,879.182C2426.32,879.182 2414.76,867.616 2414.76,853.37L2414.76,772.836C2414.76,758.589 2426.32,747.023 2440.57,747.023L2577.4,747.023C2591.61,747.023 2603.15,758.524 2603.21,772.716"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-93.9514,-209.697)">
         <g transform="matrix(16,0,0,16,159.81,133.659)"/>
         <text
           x="96.162px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="122.21px 136.13px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           19
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-93.2914,-186.855)">
         <text
           x="52.884px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="58.44px 65.328px " y="133.659px 133.659px ">
             en
           </tspan>
           ant submits Per
           <tspan x="161.088px 171.528px " y="133.659px 133.659px ">
             mi
           </tspan>
           ssion
         </text>
         <g transform="matrix(12,0,0,12,176.976,145.659)"/>
         <text
           x="78.996px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan
             x="84.552px 91.872px 95.424px 101.208px 106.092px "
             y="145.659px 145.659px 145.659px 145.659px 145.659px "
           >
             o Tra
           </tspan>
           de Request
         </text>
       </g>
     </g>
     <g id="P5.switch.on" transform="matrix(0.99842,0,0,1,2469.27,308.654)">
       <g transform="matrix(1.03286,0,0,1.58926,-88.523,-117.751)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.071,104.352 212.812,104.352L35.5,104.352C26.241,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.241,48.614 35.5,48.614L212.812,48.614C222.071,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.969716,-0,-0,0.629225,-2308.79,-120.121)">
           <path
             d="M2618.1,285.043L2617.65,285.344L2617.2,285.046"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2617.65,285.464L2617.65,339.443C2617.65,348.992 2609.9,356.744 2600.35,356.744L2417.5,356.744C2407.95,356.744 2400.2,348.992 2400.2,339.443L2400.2,285.464C2400.2,275.916 2407.95,268.163 2417.5,268.163L2600.35,268.163C2609.86,268.163 2617.58,275.851 2617.65,285.344"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-87.9975,-125.431)">
         <g transform="matrix(12,0,0,12,202.644,133.659)"/>
         <text
           x="53.328px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="58.884px 65.772px " y="133.659px 133.659px ">
             en
           </tspan>
           ant Services Switch On
         </text>
       </g>
     </g>
     <g
       id="P5.completion.certs"
       transform="matrix(0.918087,0,0,1,2197.17,910.412)"
     >
       <g transform="matrix(1.12022,0,0,1.60769,-103.042,-199.548)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.964,104.352 212.571,104.352L35.74,104.352C26.348,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.348,48.614 35.74,48.614L212.571,48.614C221.964,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.972327,-0,-0,0.622011,-2044.38,-442.166)">
           <path
             d="M2339.14,806.101L2338.69,806.403L2338.24,806.104"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2338.69,806.523L2338.69,861.128C2338.69,870.787 2330.85,878.629 2321.19,878.629L2139.32,878.629C2129.66,878.629 2121.82,870.787 2121.82,861.128L2121.82,806.523C2121.82,796.863 2129.66,789.021 2139.32,789.021L2321.19,789.021C2330.81,789.021 2338.62,796.798 2338.69,806.403"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-91.8019,-217.818)">
         <text
           x="46.878px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="52.434px 59.322px " y="133.659px 133.659px ">
             en
           </tspan>
           ant pr
           <tspan x="100.206px 107.526px " y="133.659px 133.659px ">
             ov
           </tspan>
           ides all authority
         </text>
         <text
           x="34.002px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           appr
           <tspan x="60.234px 67.554px " y="145.659px 145.659px ">
             ov
           </tspan>
           als, per
           <tspan x="115.998px 126.438px " y="145.659px 145.659px ">
             mi
           </tspan>
           ts & Completion
         </text>
         <g transform="matrix(12,0,0,12,123.426,157.659)"/>
         <g transform="matrix(12,0,0,12,127.866,157.659)"/>
         <g transform="matrix(12,0,0,12,160.542,157.659)"/>
         <text
           x="95.43px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           {"Certi\uFB01cates"}
         </text>
       </g>
     </g>
     <g id="P5.relevant.auth" transform="matrix(0.918087,0,0,1,2199.77,388.784)">
       <g transform="matrix(1.12022,0,0,1.60769,-103.042,-199.548)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.964,104.352 212.571,104.352L35.74,104.352C26.348,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.348,48.614 35.74,48.614L212.571,48.614C221.964,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.972327,-0,-0,0.622011,-2046.91,-117.707)">
           <path
             d="M2341.74,284.472L2341.29,284.774L2340.84,284.475"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2341.29,284.894L2341.29,339.499C2341.29,349.158 2333.45,357.001 2323.79,357.001L2141.92,357.001C2132.26,357.001 2124.42,349.158 2124.42,339.499L2124.42,284.894C2124.42,275.235 2132.26,267.392 2141.92,267.392L2323.79,267.392C2333.41,267.392 2341.22,275.17 2341.29,284.774"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-91.6219,-219.006)">
         <text
           x="44.094px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="49.65px 56.538px " y="133.659px 133.659px ">
             en
           </tspan>
           ant applies for all r
           <tspan x="170.094px 176.982px " y="133.659px 133.659px ">
             el
           </tspan>
           evant
         </text>
         <text
           x="40.218px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Authority Clearance Inspection
         </text>
         <g transform="matrix(12,0,0,12,154.104,157.659)"/>
         <text
           x="101.868px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Appr
           <tspan x="130.548px 137.868px " y="157.659px 157.659px ">
             ov
           </tspan>
           al
         </text>
       </g>
     </g>
     <g id="P4.form14.15" transform="matrix(0.99842,0,0,1,1919.69,534.575)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.03286,0,0,1.479,-88.3592,8.2565)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.593,104.352 213.976,104.352L34.336,104.352C25.719,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 25.719,48.614 34.336,48.614L213.976,48.614C222.593,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.969716,-0,-0,0.676134,-1776,-367.027)">
           <path
             d="M2068.67,630.411L2068.22,630.712L2067.77,630.414"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2068.23,630.832L2068.23,681.066C2068.23,689.953 2061.01,697.167 2052.12,697.167L1866.88,697.167C1857.99,697.167 1850.78,689.953 1850.78,681.066L1850.78,630.832C1850.78,621.946 1857.99,614.732 1866.88,614.732L2052.12,614.732C2060.97,614.732 2068.16,621.881 2068.22,630.712"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-88.1277,3.21013)">
         <text
           x="45.552px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Inspection Report issued and
         </text>
         <g transform="matrix(12,0,0,12,209.544,145.659)"/>
         <text
           x="46.428px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           defects addr
           <tspan x="118.212px 125.1px " y="145.659px 145.659px ">
             es
           </tspan>
           sed by T
           <tspan x="177.552px 184.44px " y="145.659px 145.659px ">
             en
           </tspan>
           ant
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-80.5097,-29.7632)">
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           14 - ARCH
         </text>
         <g transform="matrix(16,0,0,16,171.866,149.659)"/>
         <text
           x="58.746px"
           y="149.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="149.659px 149.659px ">
             {"m "}
           </tspan>
           15 - MEP
         </text>
       </g>
     </g>
     <g id="P4.rejected3" transform="matrix(0.99842,0,0,1,1932.63,359.678)">
       <g transform="matrix(0.463179,0,0,0.667807,15.0909,28.4419)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.545,104.352 213.868,104.352L34.444,104.352C25.767,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 25.767,48.614 34.444,48.614L213.868,48.614C222.545,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(2.16241,-0,-0,1.49744,-4211.72,-581.186)">
           <path
             d="M2054.32,427.431L2053.87,427.735L2053.42,427.438"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2053.87,427.855L2053.87,450.537C2053.87,454.549 2050.61,457.807 2046.6,457.807L1963.63,457.807C1959.62,457.807 1956.36,454.549 1956.36,450.537L1956.36,427.855C1956.36,423.842 1959.62,420.585 1963.63,420.585L2046.6,420.585C2050.57,420.585 2053.81,423.777 2053.87,427.735"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-55.419,-51.0455)">
         <g transform="matrix(12,0,0,12,152.88,133.659)"/>
         <text
           x="103.092px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Rejected
         </text>
       </g>
     </g>
     <g
       id="P4.awc.stat2"
       transform="matrix(1.00134,0,0,1.00772,1880.58,893.415)"
     >
       <g transform="matrix(0.605278,0,0,2.43783,-39.1886,-248.315)">
         <path
           d="M229.589,58.775L229.589,94.191C229.589,99.799 211.134,104.352 188.404,104.352L59.908,104.352C37.177,104.352 18.723,99.799 18.723,94.191L18.723,58.775C18.723,53.167 37.177,48.614 59.908,48.614L188.404,48.614C211.134,48.614 229.589,53.167 229.589,58.775Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.64992,-0,-0,0.407061,-3038.06,-261.815)">
           <path
             d="M1980.94,787.152L1980.49,787.453L1980.04,787.154"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1980.49,787.573L1980.49,874.576C1980.49,888.353 1969.3,899.538 1955.53,899.538L1877.65,899.538C1863.87,899.538 1852.69,888.353 1852.69,874.576L1852.69,787.573C1852.69,773.796 1863.87,762.611 1877.65,762.611L1955.53,762.611C1969.26,762.611 1980.42,773.731 1980.49,787.453"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-92.2404,-218.069)">
         <g transform="matrix(15.8775,0,0,15.8775,174.992,133.659)"/>
         <text
           x="80.981px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: "15.877px",
           }}
         >
           For
           <tspan x="106.83px 120.643px " y="133.659px 133.659px ">
             ms
           </tspan>
           {" 14,15"}
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-92.2301,-196.127)">
         <text
           x="90.54px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Must achieve
         </text>
         <text
           x="100.206px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Clearance
         </text>
         <text
           x="98.766px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Inspection
         </text>
         <g transform="matrix(12,0,0,12,161.94,169.659)"/>
         <text
           x="94.032px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           A
           <tspan x="102.624px 114.624px " y="169.659px 169.659px ">
             WC
           </tspan>
           {" Status"}
         </text>
       </g>
     </g>
     <g
       id="P4.reinspection.req"
       transform="matrix(0.99842,0,0,1,1621.39,833.399)"
     >
       <g transform="matrix(1.03815,0,0,0.667807,-55.0672,29.8194)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 226.446,104.352 222.575,104.352L25.737,104.352C21.866,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 21.866,48.614 25.737,48.614L222.575,48.614C226.446,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(0.964772,-0,-0,1.49744,-1511.23,-1292.62)">
           <path
             d="M1804.83,902.529L1804.38,902.833L1803.93,902.537"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1804.39,902.953L1804.39,925.635C1804.39,929.647 1801.13,932.905 1797.12,932.905L1593.09,932.905C1589.08,932.905 1585.82,929.647 1585.82,925.635L1585.82,902.953C1585.82,898.941 1589.08,895.683 1593.09,895.683L1797.12,895.683C1801.09,895.683 1804.32,898.876 1804.38,902.833"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-54.1904,-49.596)">
         <g transform="matrix(12,0,0,12,199.77,133.659)"/>
         <text
           x="56.202px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Re-inspection as r
           <tspan x="156.198px 163.086px " y="133.659px 133.659px ">
             eq
           </tspan>
           uir
           <tspan x="185.322px 192.21px " y="133.659px 133.659px ">
             ed
           </tspan>
         </text>
       </g>
     </g>
     <g id="P4.awc.stat" transform="matrix(1.00134,0,0,1.00772,1614.05,882.15)">
       <g transform="matrix(0.605278,0,0,2.43783,-39.1886,-248.315)">
         <path
           d="M229.589,58.775L229.589,94.191C229.589,99.799 211.134,104.352 188.404,104.352L59.908,104.352C37.177,104.352 18.723,99.799 18.723,94.191L18.723,58.775C18.723,53.167 37.177,48.614 59.908,48.614L188.404,48.614C211.134,48.614 229.589,53.167 229.589,58.775Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.64992,-0,-0,0.407061,-2598.3,-257.229)">
           <path
             d="M1714.41,775.887L1713.96,776.188L1713.51,775.889"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1713.96,776.309L1713.96,863.311C1713.96,877.088 1702.77,888.273 1689,888.273L1611.12,888.273C1597.34,888.273 1586.15,877.088 1586.15,863.311L1586.15,776.309C1586.15,762.532 1597.34,751.347 1611.12,751.347L1689,751.347C1702.73,751.347 1713.89,762.467 1713.96,776.188"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-91.9121,-211.832)">
         <text
           x="90.54px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Must achieve
         </text>
         <text
           x="100.206px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Clearance
         </text>
         <text
           x="98.766px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Inspection
         </text>
         <g transform="matrix(12,0,0,12,161.94,169.659)"/>
         <text
           x="94.032px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           A
           <tspan x="102.624px 114.624px " y="169.659px 169.659px ">
             WC
           </tspan>
           {" Status"}
         </text>
       </g>
     </g>
     <g id="P4.approved2" transform="matrix(0.99842,0,0,1,1976.16,731.533)">
       <g transform="matrix(0.390838,0,0,1.17809,6.24145,37.7005)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 214.862,104.352 196.723,104.352L51.589,104.352C33.45,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 33.45,48.614 51.589,48.614L196.723,48.614C214.862,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.56265,-0,-0,0.848829,-5080.19,-652.947)">
           <path
             d="M2072.43,838.908L2071.98,839.21L2071.53,838.912"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2071.98,839.33L2071.98,879.344C2071.98,886.422 2066.24,892.169 2059.16,892.169L2002.53,892.169C1995.45,892.169 1989.7,886.422 1989.7,879.344L1989.7,839.33C1989.7,832.252 1995.45,826.505 2002.53,826.505L2059.16,826.505C2066.2,826.505 2071.92,832.187 2071.98,839.21"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-72.812,-2.68677)">
         <g transform="matrix(12,0,0,12,156.546,133.659)"/>
         <text
           x="99.426px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Appr
           <tspan x="128.106px 135.426px " y="133.659px 133.659px ">
             ov
           </tspan>
           ed
         </text>
       </g>
     </g>
     <g id="P4.rejected2" transform="matrix(0.99842,0,0,1,1976.46,662.047)">
       <g transform="matrix(0.390838,0,0,1.17809,6.24145,37.7005)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 214.862,104.352 196.723,104.352L51.589,104.352C33.45,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 33.45,48.614 51.589,48.614L196.723,48.614C214.862,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.56265,-0,-0,0.848829,-5080.94,-593.966)">
           <path
             d="M2072.73,769.422L2072.28,769.724L2071.83,769.426"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2072.28,769.844L2072.28,809.858C2072.28,816.936 2066.53,822.683 2059.45,822.683L2002.82,822.683C1995.74,822.683 1989.99,816.936 1989.99,809.858L1989.99,769.844C1989.99,762.766 1995.74,757.019 2002.82,757.019L2059.45,757.019C2066.49,757.019 2072.21,762.701 2072.28,769.724"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-73.25,-2.75877)">
         <g transform="matrix(12,0,0,12,152.88,133.659)"/>
         <text
           x="103.092px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Rejected
         </text>
       </g>
     </g>
     <g id="P4.approved" transform="matrix(0.99842,0,0,1,1707.48,728.732)">
       <g transform="matrix(0.390838,0,0,1.17809,6.24145,37.7005)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 214.862,104.352 196.723,104.352L51.589,104.352C33.45,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 33.45,48.614 51.589,48.614L196.723,48.614C214.862,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.56265,-0,-0,0.848829,-4391.65,-650.57)">
           <path
             d="M1803.75,836.107L1803.3,836.409L1802.85,836.111"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1803.3,836.529L1803.3,876.543C1803.3,883.621 1797.55,889.368 1790.48,889.368L1733.84,889.368C1726.76,889.368 1721.02,883.621 1721.02,876.543L1721.02,836.529C1721.02,829.451 1726.76,823.704 1733.84,823.704L1790.48,823.704C1797.51,823.704 1803.24,829.386 1803.3,836.409"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-72.812,-2.68677)">
         <g transform="matrix(12,0,0,12,156.546,133.659)"/>
         <text
           x="99.426px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Appr
           <tspan x="128.106px 135.426px " y="133.659px 133.659px ">
             ov
           </tspan>
           ed
         </text>
       </g>
     </g>
     <g id="P4.rejected" transform="matrix(0.99842,0,0,1,1707.94,656.076)">
       <g transform="matrix(0.390838,0,0,1.17809,6.24145,37.7005)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 214.862,104.352 196.723,104.352L51.589,104.352C33.45,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 33.45,48.614 51.589,48.614L196.723,48.614C214.862,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.56265,-0,-0,0.848829,-4392.84,-588.897)">
           <path
             d="M1804.22,763.451L1803.77,763.753L1803.32,763.455"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1803.77,763.873L1803.77,803.887C1803.77,810.965 1798.02,816.712 1790.94,816.712L1734.31,816.712C1727.23,816.712 1721.48,810.965 1721.48,803.887L1721.48,763.873C1721.48,756.795 1727.23,751.048 1734.31,751.048L1790.94,751.048C1797.98,751.048 1803.7,756.73 1803.77,763.753"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-73.25,-2.75877)">
         <g transform="matrix(12,0,0,12,152.88,133.659)"/>
         <text
           x="103.092px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Rejected
         </text>
       </g>
     </g>
     <g
       id="P4.form12.approval"
       transform="matrix(0.99842,0,0,1,1929.39,388.769)"
       style={{cursor: 'pointer'}} onClick={handleClick}
       onMouseOver={handleMouseOver}
       onMouseOut={handleMouseOut}>
       <g transform="matrix(0.779415,0,0,1.33171,-83.569,18.9797)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.241,104.352 210.959,104.352L37.353,104.352C27.071,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.071,48.614 37.353,48.614L210.959,48.614C221.241,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.28504,-0,-0,0.750912,-2372.13,-306.184)">
           <path
             d="M2025.06,486.565L2024.61,486.866L2024.16,486.568"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2024.61,486.987L2024.61,532.218C2024.61,540.219 2018.12,546.715 2010.12,546.715L1875.02,546.715C1867.02,546.715 1860.52,540.219 1860.52,532.218L1860.52,486.987C1860.52,478.985 1867.02,472.489 1875.02,472.489L2010.12,472.489C2018.08,472.489 2024.55,478.92 2024.61,486.866"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-115.11,-3.7529)">
         <text
           x="67.644px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Landlor
           <tspan x="110.088px 117.648px " y="133.659px 133.659px ">
             {"d "}
           </tspan>
           signs/issues
         </text>
         <g transform="matrix(12,0,0,12,174.978,145.659)"/>
         <text
           x="80.994px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Appr
           <tspan x="109.674px 116.994px " y="145.659px 145.659px ">
             ov
           </tspan>
           al of SCR
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-77.6024,-22.2821)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           12
         </text>
       </g>
     </g>
     <g id="P4.form12" transform="matrix(0.918087,0,0,1,1936.02,389.137)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.12022,0,0,1.49675,-99.0215,-194.053)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.49,104.352 213.746,104.352L34.566,104.352C25.822,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 25.822,48.614 34.566,48.614L213.746,48.614C222.49,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.972327,-0,-0,0.668113,-1794.05,-130.338)">
           <path
             d="M2081.68,283.72L2081.23,284.021L2080.78,283.723"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2081.23,284.142L2081.23,334.979C2081.23,343.971 2073.93,351.273 2064.94,351.273L1880.66,351.273C1871.67,351.273 1864.37,343.971 1864.37,334.979L1864.37,284.142C1864.37,275.149 1871.67,267.848 1880.66,267.848L2064.94,267.848C2073.89,267.848 2081.17,275.084 2081.23,284.021"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-87.6498,-200.545)">
         <text
           x="52.098px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="57.654px 64.542px " y="133.659px 133.659px ">
             en
           </tspan>
           ant applies for Services
         </text>
         <g transform="matrix(12,0,0,12,202.068,145.659)"/>
         <text
           x="53.904px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Connection Request (SCR)
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-54.8938,-220.022)">
         <g transform="matrix(16,0,0,16,130.698,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           FORM 12
         </text>
       </g>
     </g>
     <g id="P4.form10" transform="matrix(0.99842,0,0,1,1662.6,394.674)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.03021,0,0,1.6249,-95.4066,-206.666)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.883,104.352 212.391,104.352L35.921,104.352C26.429,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.429,48.614 35.921,48.614L212.391,48.614C221.883,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.972216,-0,-0,0.615421,-1523.8,-115.704)">
           <path
             d="M1803.94,284.269L1803.5,284.57L1803.05,284.272"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1803.5,284.691L1803.5,339.88C1803.5,349.643 1795.57,357.569 1785.81,357.569L1604.29,357.569C1594.53,357.569 1586.61,349.643 1586.61,339.88L1586.61,284.691C1586.61,274.928 1594.53,267.002 1604.29,267.002L1785.81,267.002C1795.53,267.002 1803.43,274.863 1803.5,284.57"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-95.5407,-206.545)">
         <text
           x="37.89px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="43.446px 50.334px " y="133.659px 133.659px ">
             en
           </tspan>
           ant applies for various W
           <tspan x="199.206px 206.526px " y="133.659px 133.659px ">
             or
           </tspan>
           k
         </text>
         <g transform="matrix(12,0,0,12,202.188,145.659)"/>
         <text
           x="53.784px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Inspection Requests (WIR)
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-62.5827,-226.022)">
         <g transform="matrix(16,0,0,16,130.698,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           FORM 10
         </text>
       </g>
     </g>
     <g id="P3.form09b" transform="matrix(0.99842,0,0,1,1385.63,652.818)">
       <g transform="matrix(1.07806,0,0,2.46289,-89.2723,-24.0167)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 218.427,104.352 204.679,104.352L43.633,104.352C29.885,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 29.885,48.614 43.633,48.614L204.679,48.614C218.427,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.929058,-0,-0,0.406027,-1204.52,-255.31)">
           <path
             d="M1544.07,774.923L1543.62,775.224L1543.17,774.925"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1543.62,775.344L1543.62,858.996C1543.62,873.793 1531.61,885.807 1516.81,885.807L1343.46,885.807C1328.67,885.807 1316.65,873.793 1316.65,858.996L1316.65,775.344C1316.65,760.546 1328.67,748.532 1343.46,748.532L1516.81,748.532C1531.57,748.532 1543.56,760.481 1543.62,775.224"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-83.7407,30.2319)">
         <text
           x="34.23px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Landlor
           <tspan x="76.674px 84.234px " y="133.659px 133.659px ">
             {"d "}
           </tspan>
           Issues Recor
           <tspan x="157.77px 165.33px " y="133.659px 133.659px ">
             {"d "}
           </tspan>
           of T
           <tspan x="189.75px 196.638px " y="133.659px 133.659px ">
             en
           </tspan>
           ant
         </text>
         <g transform="matrix(12,0,0,12,210.858,145.659)"/>
         <text
           x="45.114px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Mobilization with site Photos
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-51.3787,5.97674)">
         <g transform="matrix(16,0,0,16,132.474,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           09b
         </text>
       </g>
     </g>
     <g id="P3.form09a" transform="matrix(0.99842,0,0,1,1390.7,393.449)">
       <g transform="matrix(1.11733,0,0,1.6249,-97.0378,-206.666)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.484,104.352 213.732,104.352L34.58,104.352C25.828,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 25.828,48.614 34.58,48.614L213.732,48.614C222.484,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.896409,-0,-0,0.615421,-1159.79,-114.95)">
           <path
             d="M1550.38,283.044L1549.93,283.345L1549.48,283.047"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1549.93,283.466L1549.93,338.655C1549.93,348.418 1542.01,356.344 1532.25,356.344L1332.39,356.344C1322.63,356.344 1314.7,348.418 1314.7,338.655L1314.7,283.466C1314.7,273.703 1322.63,265.776 1332.39,265.776L1532.25,265.776C1541.97,265.776 1549.87,273.638 1549.93,283.345"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-86.1152,-195.545)">
         <g transform="matrix(12,0,0,12,198.09,133.659)"/>
         <text
           x="57.882px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="63.438px 70.326px " y="133.659px 133.659px ">
             en
           </tspan>
           ant Mobilized on Site
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-87.3572,-220.022)">
         <g transform="matrix(16,0,0,16,199.162,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           FORM 9A - Signed
         </text>
       </g>
     </g>
     <g
       id="P3.fitout.musthave"
       transform="matrix(0.99842,0,0,1,1377.57,626.164)"
     >
       <g transform="matrix(0.818157,0,0,2.9625,-92.9641,-273.469)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 211.898,104.352 190.108,104.352L58.204,104.352C36.414,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 36.414,48.614 58.204,48.614L190.108,48.614C211.898,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.22419,-0,-0,0.337553,-1572.79,-119.053)">
           <path
             d="M1472.75,528.544L1472.3,528.845L1471.85,528.545"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1472.3,528.965L1472.3,629.586C1472.3,647.385 1457.85,661.836 1440.05,661.836L1332.3,661.836C1314.5,661.836 1300.05,647.385 1300.05,629.586L1300.05,528.965C1300.05,511.165 1314.5,496.714 1332.3,496.714L1440.05,496.714C1457.81,496.714 1472.24,511.1 1472.3,528.845"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-124.462,-210.197)">
         <text
           x="60.379px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - POW
         </text>
         <text
           x="60.379px"
           y="149.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - PTW
         </text>
         <text
           x="60.379px"
           y="165.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Manpower List
         </text>
         <text
           x="60.379px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - HSE/PM Signed Report
         </text>
         <text
           x="60.379px"
           y="197.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - 24/7 Emer
           <tspan x="126.787px 134.347px " y="197.659px 197.659px ">
             ge
           </tspan>
           ncy
         </text>
         <text
           x="60.379px"
           y="213.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Contact details available
         </text>
         <g transform="matrix(12,0,0,12,105.691,229.659)"/>
         <text
           x="67.483px"
           y="229.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           on site
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-117.634,-239.098)">
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 14,
           }}
         >
           Fit Out Contractor
         </text>
         <g transform="matrix(14,0,0,14,130.804,147.659)"/>
         <text
           x="58.746px"
           y="147.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 14,
           }}
         >
           must have:
         </text>
       </g>
     </g>
     <g id="P3.docs.req" transform="matrix(0.99842,0,0,1,1064.32,609.151)">
       <g transform="matrix(1.01918,0,0,0.667807,-54.7198,57.0419)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 226.387,104.352 222.444,104.352L25.867,104.352C21.924,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 21.924,48.614 25.867,48.614L222.444,48.614C226.387,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(0.982733,-0,-0,1.49744,-992.248,-997.584)">
           <path
             d="M1243.75,705.504L1243.3,705.808L1242.85,705.511"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1243.31,705.928L1243.31,728.61C1243.31,732.622 1240.05,735.88 1236.04,735.88L1036,735.88C1031.99,735.88 1028.74,732.622 1028.74,728.61L1028.74,705.928C1028.74,701.916 1031.99,698.658 1036,698.658L1236.04,698.658C1240.01,698.658 1243.24,701.851 1243.3,705.808"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-56.4568,-28.3015)">
         <text
           x="45.576px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Upon r
           <tspan x="84.456px 91.344px " y="133.659px 133.659px ">
             ec
           </tspan>
           eipt of For
           <tspan x="157.98px 168.42px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           9 Docs
         </text>
         <g transform="matrix(12,0,0,12,179.43,145.659)"/>
         <text
           x="76.542px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           and Requir
           <tspan x="137.886px 144.774px " y="145.659px 145.659px ">
             em
           </tspan>
           ents
         </text>
       </g>
     </g>
     <g id="P3.no.permit.work" transform="matrix(0.99842,0,0,1,979.047,806.864)">
       <g transform="matrix(1.78725,0,0,0.667807,-152.223,56.0419)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 227.763,104.352 225.515,104.352L22.797,104.352C20.549,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 20.549,48.614 22.797,48.614L225.515,48.614C227.763,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(0.560405,-0,-0,1.49744,-463.491,-1292.15)">
           <path
             d="M1237.19,902.217L1236.75,902.52L1236.3,902.224"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1236.75,902.641L1236.75,925.322C1236.75,929.335 1233.49,932.592 1229.48,932.592L867.745,932.592C863.732,932.592 860.475,929.335 860.475,925.322L860.475,902.641C860.475,898.628 863.732,895.371 867.745,895.371L1229.48,895.371C1233.45,895.371 1236.68,898.563 1236.75,902.52"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-58.7555,-22.0775)">
         <g transform="matrix(12,0,0,12,190.512,133.659)"/>
         <text
           x="65.46px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
             fill: "rgb(206,55,52)",
           }}
         >
           No Per
           <tspan x="105.66px 116.1px " y="133.659px 133.659px ">
             mi
           </tspan>
           t = No W
           <tspan x="171.636px 178.956px " y="133.659px 133.659px ">
             or
           </tspan>
           k
         </text>
       </g>
     </g>
     <g id="P3.no.dda.noc" transform="matrix(0.99842,0,0,1,976.98,267.062)">
       <g transform="matrix(0.538231,0,0,0.926886,-128.837,43.447)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.175,104.352 210.812,104.352L37.5,104.352C27.137,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.137,48.614 37.5,48.614L210.812,48.614C221.175,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(1.86088,-0,-0,1.07888,-1578.67,-335.003)">
           <path
             d="M972.17,365.237L971.722,365.539L971.27,365.242"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M971.723,365.659L971.723,397.141C971.723,402.71 967.201,407.231 961.632,407.231L868.498,407.231C862.929,407.231 858.407,402.71 858.407,397.141L858.407,365.659C858.407,360.09 862.929,355.569 868.498,355.569L961.632,355.569C967.161,355.569 971.657,360.025 971.722,365.539"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-190.353,-21.1813)">
         <text
           x="100.11px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
             fill: "rgb(206,55,52)",
           }}
         >
           No DDA=
         </text>
         <g transform="matrix(12,0,0,12,152.304,145.659)"/>
         <text
           x="103.668px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
             fill: "rgb(206,55,52)",
           }}
         >
           No NOC
         </text>
       </g>
     </g>
     <g
       id="P3.form09a1"
       transform="matrix(0.99842,0,0,1,1131.66,656.821)"
     >
       <g transform="matrix(0.693164,0,0,2.46289,-40.4585,-24.0167)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 212.229,104.352 190.847,104.352L57.464,104.352C36.082,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 36.082,48.614 57.464,48.614L190.847,48.614C212.229,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.44494,-0,-0,0.406027,-1576.82,-256.936)">
           <path
             d="M1250.61,778.926L1250.16,779.227L1249.71,778.928"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1250.16,779.347L1250.16,862.999C1250.16,877.797 1238.14,889.811 1223.35,889.811L1131.04,889.811C1116.24,889.811 1104.22,877.797 1104.22,862.999L1104.22,779.347C1104.22,764.55 1116.24,752.536 1131.04,752.536L1223.35,752.536C1238.1,752.536 1250.09,764.485 1250.16,779.227"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-82.6063,30.2319)">
         <text
           x="77.106px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Mobilization NOC
         </text>
         <g transform="matrix(12,0,0,12,92.1003,145.659)"/>
         <g transform="matrix(12,0,0,12,96.5403,145.659)"/>
         <text
           x="66.996px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           {"Noti\uFB01cation issued to"}
         </text>
         <text
           x="92.886px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Landlor
           <tspan x="135.33px 142.89px " y="157.659px 157.659px ">
             {"d "}
           </tspan>
           for
         </text>
         <text
           x="69.546px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           acknowledgement &
         </text>
         <g transform="matrix(12,0,0,12,146.43,181.659)"/>
         <text
           x="109.542px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           r
           <tspan x="114.21px 121.098px " y="181.659px 181.659px ">
             ec
           </tspan>
           or
           <tspan x="138.87px " y="181.659px ">
             d
           </tspan>
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-49.5603,5.97674)">
         <g transform="matrix(16,0,0,16,130.986,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           09a
         </text>
       </g>
     </g>
     <g id="P3.form08" transform="matrix(0.99842,0,0,1,879.233,659.001)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.14206,0,0,2.48138,-39.5984,-28.5073)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 218.974,104.352 205.899,104.352L42.413,104.352C29.338,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 29.338,48.614 42.413,48.614L205.899,48.614C218.974,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.876994,-0,-0,0.403001,-736.41,-254.089)">
           <path
             d="M1101.94,777.716L1101.49,778.017L1101.04,777.718"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1101.49,778.137L1101.49,862.417C1101.49,877.325 1089.38,889.43 1074.47,889.43L888.059,889.43C873.15,889.43 861.046,877.325 861.046,862.417L861.046,778.137C861.046,763.228 873.15,751.124 888.059,751.124L1074.47,751.124C1089.34,751.124 1101.42,763.163 1101.49,778.017"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-26.1209,9.74983)">
         <text
           x="41.22px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Joint Inspection by T
           <tspan x="158.316px 165.204px " y="133.659px 133.659px ">
             en
           </tspan>
           ant and
         </text>
         <text
           x="34.44px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Landlor
           <tspan x="76.884px 84.444px " y="145.659px 145.659px ">
             {"d "}
           </tspan>
           Repr
           <tspan x="114.888px 121.776px " y="145.659px 145.659px ">
             es
           </tspan>
           entative for Unit
         </text>
         <text
           x="100.104px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Handover
         </text>
         <text
           x="41.328px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Landlor
           <tspan x="83.772px 91.332px " y="181.659px 181.659px ">
             {"d "}
           </tspan>
           issues Recor
           <tspan x="164.436px 171.996px " y="181.659px 181.659px ">
             {"d "}
           </tspan>
           of Unit
         </text>
         <g transform="matrix(12,0,0,12,155.868,193.659)"/>
         <text
           x="100.104px"
           y="193.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Handover
         </text>
       </g>
       <g transform="matrix(1,0,0,1,11.3771,-11.0973)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           08
         </text>
       </g>
     </g>
     <g id="P3.premob" transform="matrix(0.99842,0,0,1,1026.11,283.876)">
       <g transform="matrix(1.02732,0,0,1.833,-25.7984,3.51216)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.871,104.352 210.134,104.352L38.178,104.352C27.44,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.44,48.614 38.178,48.614L210.134,48.614C220.871,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.97495,-0,-0,0.545554,-975.291,-156.786)">
           <path
             d="M1236.29,396.031L1235.84,396.332L1235.39,396.034"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1235.84,396.452L1235.84,458.71C1235.84,469.723 1226.9,478.664 1215.88,478.664L1039.51,478.664C1028.5,478.664 1019.55,469.723 1019.55,458.71L1019.55,396.452C1019.55,385.439 1028.5,376.498 1039.51,376.498L1215.88,376.498C1226.86,376.498 1235.77,385.374 1235.84,396.332"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-26.2612,14.1892)">
         <text
           x="51.774px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="57.33px 64.65px " y="133.659px 133.659px ">
             {"o "}
           </tspan>
           discuss MEP Mandatory
         </text>
         <text
           x="71.664px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           & Fit Out Execution
         </text>
         <g transform="matrix(12,0,0,12,167.208,157.659)"/>
         <text
           x="88.764px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Requir
           <tspan x="125.664px 132.552px " y="157.659px 157.659px ">
             em
           </tspan>
           ents
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-52.4452,-5.17057)">
         <g transform="matrix(16,0,0,16,249.562,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           Pr
           <tspan x="75.05px 84.234px " y="133.659px 133.659px ">
             e-
           </tspan>
           mobilization Meeting
         </text>
       </g>
     </g>
     <g id="P3.Form09" transform="matrix(0.99842,0,0,1,1027.17,438.869)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.02539,0,0,3.55941,-22.7304,-120.058)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 212.629,104.352 191.74,104.352L56.572,104.352C35.683,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 35.683,48.614 56.572,48.614L191.74,48.614C212.629,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.976785,-0,-0,0.280946,-981.153,-89.5688)">
           <path
             d="M1239.97,530.177L1239.52,530.478L1239.07,530.179"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1239.52,530.598L1239.52,651.493C1239.52,672.879 1222.15,690.242 1200.77,690.242L1062.39,690.242C1041,690.242 1023.64,672.879 1023.64,651.493L1023.64,530.598C1023.64,509.212 1041,491.849 1062.39,491.849L1200.77,491.849C1222.12,491.849 1239.45,509.147 1239.52,530.478"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.991,-28.6531)">
         <text
           x="51.33px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Pr
           <tspan x="63.558px 70.446px " y="133.659px 133.659px ">
             e-
           </tspan>
           Mobilization Checklist
         </text>
         <text
           x="51.33px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Compliance:
         </text>
         <text
           x="51.33px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Final appr
           <tspan x="114.906px 122.226px " y="157.659px 157.659px ">
             ov
           </tspan>
           ed Drawings
         </text>
         <text
           x="51.33px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Contractor&aposs All Risk Ins.
         </text>
         <text
           x="51.33px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Undated Fit Out Deposit
         </text>
         <text
           x="51.33px"
           y="193.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - HSE Induction
         </text>
         <g transform="matrix(12,0,0,12,173.082,205.659)"/>
         <g transform="matrix(12,0,0,12,177.522,205.659)"/>
         <text
           x="51.33px"
           y="205.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           {"- HSE Personnel Certi\uFB01cate"}
         </text>
         <text
           x="51.33px"
           y="217.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - MS/RA
         </text>
         <text
           x="51.33px"
           y="229.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Pr
           <tspan x="70.662px 77.982px " y="229.659px 229.659px ">
             og
           </tspan>
           ram of W
           <tspan x="137.958px 145.278px " y="229.659px 229.659px ">
             or
           </tspan>
           k (POW)
         </text>
         <text
           x="51.33px"
           y="241.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Authority appr
           <tspan x="142.65px 149.97px " y="241.659px 241.659px ">
             ov
           </tspan>
           al (Civil
         </text>
         <text
           x="51.33px"
           y="253.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Defense Municipality)
         </text>
         <text
           x="51.33px"
           y="265.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Per
           <tspan x="77.982px 88.422px " y="265.659px 265.659px ">
             mi
           </tspan>
           t T
           <tspan
             x="105.534px 112.854px 116.406px 128.19px 135.51px "
             y="265.659px 265.659px 265.659px 265.659px 265.659px "
           >
             o Wor
           </tspan>
           k (PTW)
         </text>
       </g>
       <g transform="matrix(1,0,0,1,13.4826,-51.0973)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           09
         </text>
       </g>
     </g>
     <g id="P3.landlord.noc" transform="matrix(0.99842,0,0,1,944.72,394.281)">
       <g transform="matrix(1.80828,0,0,1.6249,-122.414,-206.666)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 225.199,104.352 219.791,104.352L28.521,104.352C23.113,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 23.113,48.614 28.521,48.614L219.791,48.614C225.199,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.553887,-0,-0,0.615421,-455.572,-115.463)">
           <path
             d="M1237.45,283.876L1237,284.178L1236.55,283.879"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1237,284.298L1237,339.488C1237,349.251 1229.08,357.177 1219.32,357.177L873.991,357.177C864.229,357.177 856.302,349.251 856.302,339.488L856.302,284.298C856.302,274.535 864.229,266.609 873.991,266.609L1219.32,266.609C1229.04,266.609 1236.94,274.47 1237,284.178"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-25.7901,-202.545)">
         <g transform="matrix(12,0,0,12,285.072,133.659)"/>
         <text
           x="-29.1px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="-23.544px -16.656px " y="133.659px 133.659px ">
             en
           </tspan>
           ant to apply & obtain Authority Per
           <tspan x="192.624px 203.064px " y="133.659px 133.659px ">
             mi
           </tspan>
           t & Appr
           <tspan x="255.96px 263.28px " y="133.659px 133.659px ">
             ov
           </tspan>
           als
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-43.2521,-229.022)">
         <g transform="matrix(16,0,0,16,231.77,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           Landlor
           <tspan x="115.338px 125.418px " y="133.659px 133.659px ">
             d&apos
           </tspan>
           s NOC issued
         </text>
       </g>
     </g>
     <g id="P2.5wd" transform="matrix(0.99842,0,0,1,422.739,799.047)">
       <g transform="matrix(1.068,0,0,0.676323,-190.211,63.3736)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 226.495,104.352 222.684,104.352L25.628,104.352C21.817,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 21.817,48.614 25.628,48.614L222.684,48.614C226.495,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(0.937812,-0,-0,1.47858,-218.35,-1275.16)">
           <path
             d="M478.088,902.239L477.641,902.542L477.188,902.246"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M477.642,902.663L477.642,925.634C477.642,929.697 474.343,932.996 470.279,932.996L260.156,932.996C256.092,932.996 252.793,929.697 252.793,925.634L252.793,902.663C252.793,898.599 256.092,895.3 260.156,895.3L470.279,895.3C474.303,895.3 477.577,898.534 477.641,902.542"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-185.653,-21.4625)">
         <text
           x="58.092px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           CD Review issued within
         </text>
         <g transform="matrix(12,0,0,12,208.308,145.659)"/>
         <text
           x="47.664px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           5 working days fr
           <tspan x="147.204px 154.524px " y="145.659px 145.659px ">
             om
           </tspan>
           {" r"}
           <tspan x="173.184px 180.072px " y="145.659px 145.659px ">
             ec
           </tspan>
           eipt
         </text>
       </g>
     </g>
     <g id="P2.7wd" transform="matrix(0.99842,0,0,1,700.172,799.003)">
       <g transform="matrix(1.068,0,0,0.676323,-190.211,63.3736)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 226.495,104.352 222.684,104.352L25.628,104.352C21.817,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 21.817,48.614 25.628,48.614L222.684,48.614C226.495,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(246,175,174)",
           }}
         />
         <g transform="matrix(0.937812,-0,-0,1.47858,-478.53,-1275.1)">
           <path
             d="M755.521,902.194L755.074,902.498L754.622,902.201"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M755.075,902.618L755.075,925.589C755.075,929.652 751.776,932.952 747.712,932.952L537.589,932.952C533.525,932.952 530.226,929.652 530.226,925.589L530.226,902.618C530.226,898.554 533.525,895.255 537.589,895.255L747.712,895.255C751.736,895.255 755.01,898.489 755.074,902.498"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-185.653,-21.4625)">
         <text
           x="58.644px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           FD Review issued within
         </text>
         <g transform="matrix(12,0,0,12,208.308,145.659)"/>
         <text
           x="47.664px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           7 working days fr
           <tspan x="147.204px 154.524px " y="145.659px 145.659px ">
             om
           </tspan>
           {" r"}
           <tspan x="173.184px 180.072px " y="145.659px 145.659px ">
             ec
           </tspan>
           eipt
         </text>
       </g>
     </g>
     <g id="P2.MEP.DCM" transform="matrix(0.99842,0,0,1,518.235,658.344)">
       <g transform="matrix(0.589854,0,0,2.47176,2.64328,-27.5409)">
         <path
           d="M229.589,58.427L229.589,94.539C229.589,99.955 211.134,104.352 188.404,104.352L59.908,104.352C37.177,104.352 18.723,99.955 18.723,94.539L18.723,58.427C18.723,53.011 37.177,48.614 59.908,48.614L188.404,48.614C211.134,48.614 229.589,53.011 229.589,58.427Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.69802,-0,-0,0.404569,-884.453,-255.204)">
           <path
             d="M656.533,774.799L656.083,775.1L655.633,774.801"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M656.084,775.22L656.084,864.48C656.084,877.867 645.216,888.735 631.829,888.735L556.155,888.735C542.768,888.735 531.9,877.867 531.9,864.48L531.9,775.22C531.9,761.834 542.768,750.965 556.155,750.965L631.829,750.965C645.176,750.965 656.019,761.769 656.083,775.1"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-52.2231,-9.90456)">
         <text
           x="89.658px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           MEP & ARCH
         </text>
         <text
           x="85.98px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Design Review
         </text>
         <g transform="matrix(12,0,0,12,141.216,169.659)"/>
         <g transform="matrix(12,0,0,12,145.656,169.659)"/>
         <text
           x="72.756px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           {"Design Clari\uFB01cation"}
         </text>
         <text
           x="84.336px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Meeting (DCM)
         </text>
         <text
           x="102.21px"
           y="193.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           arranged
         </text>
         <g transform="matrix(12,0,0,12,179.97,217.659)"/>
         <text
           x="76.002px"
           y="217.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           DCM MOM issued
         </text>
       </g>
     </g>
     <g id="P2.CD.DCM" transform="matrix(0.99842,0,0,1,240.172,658.607)">
       <g transform="matrix(0.589854,0,0,2.47176,2.64328,-27.5409)">
         <path
           d="M229.589,58.427L229.589,94.539C229.589,99.955 211.134,104.352 188.404,104.352L59.908,104.352C37.177,104.352 18.723,99.955 18.723,94.539L18.723,58.427C18.723,53.011 37.177,48.614 59.908,48.614L188.404,48.614C211.134,48.614 229.589,53.011 229.589,58.427Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.69802,-0,-0,0.404569,-412.297,-255.31)">
           <path
             d="M378.47,775.063L378.021,775.364L377.57,775.065"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M378.021,775.484L378.021,864.744C378.021,878.131 367.153,888.999 353.766,888.999L278.092,888.999C264.706,888.999 253.837,878.131 253.837,864.744L253.837,775.484C253.837,762.097 264.706,751.229 278.092,751.229L353.766,751.229C367.113,751.229 377.956,762.032 378.021,775.364"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-52.2231,-9.90456)">
         <text
           x="82.878px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Concept Design
         </text>
         <text
           x="93.108px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           (CD Review)
         </text>
         <g transform="matrix(12,0,0,12,141.216,169.659)"/>
         <g transform="matrix(12,0,0,12,145.656,169.659)"/>
         <text
           x="72.756px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           {"Design Clari\uFB01cation"}
         </text>
         <text
           x="84.336px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Meeting (DCM)
         </text>
         <text
           x="102.21px"
           y="193.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           arranged
         </text>
         <g transform="matrix(12,0,0,12,179.97,217.659)"/>
         <text
           x="76.002px"
           y="217.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           DCM MOM issued
         </text>
       </g>
     </g>
     <g id="P2.AWC2" transform="matrix(0.99842,0,0,1,651.249,728.776)">
       <g transform="matrix(0.41342,0,0,1.14203,5.81864,40.7337)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 216.093,104.352 199.469,104.352L48.843,104.352C32.219,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 32.219,48.614 48.843,48.614L199.469,48.614C216.093,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.42267,-0,-0,0.875636,-1591.84,-673.81)">
           <path
             d="M752.273,837.039L751.825,837.341L751.373,837.043"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M751.825,837.461L751.825,876.25C751.825,883.111 746.255,888.682 739.393,888.682L677.219,888.682C670.358,888.682 664.787,883.111 664.787,876.25L664.787,837.461C664.787,830.599 670.358,825.029 677.219,825.029L739.393,825.029C746.215,825.029 751.76,830.534 751.825,837.341"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-70.4311,-14.1599)">
         <text
           x="119.322px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           CD
         </text>
         <text
           x="99.426px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Appr
           <tspan x="128.106px 135.426px " y="145.659px 145.659px ">
             ov
           </tspan>
           ed
         </text>
         <g transform="matrix(12,0,0,12,146.16,157.659)"/>
         <text
           x="109.812px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           (A
           <tspan x="122.172px 134.172px " y="157.659px 157.659px ">
             WC
           </tspan>
           )
         </text>
       </g>
     </g>
     <g id="P2.AWC" transform="matrix(0.99842,0,0,1,373.257,727.711)">
       <g transform="matrix(0.41342,0,0,1.14203,5.81864,40.7337)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 216.093,104.352 199.469,104.352L48.843,104.352C32.219,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 32.219,48.614 48.843,48.614L199.469,48.614C216.093,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.42267,-0,-0,0.875636,-918.353,-672.878)">
           <path
             d="M474.281,835.974L473.832,836.276L473.381,835.978"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M473.833,836.396L473.833,875.185C473.833,882.046 468.262,887.617 461.4,887.617L399.227,887.617C392.365,887.617 386.794,882.046 386.794,875.185L386.794,836.396C386.794,829.534 392.365,823.964 399.227,823.964L461.4,823.964C468.222,823.964 473.767,829.469 473.832,836.276"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-70.4311,-14.1599)">
         <text
           x="119.322px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           CD
         </text>
         <text
           x="99.426px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Appr
           <tspan x="128.106px 135.426px " y="145.659px 145.659px ">
             ov
           </tspan>
           ed
         </text>
         <g transform="matrix(12,0,0,12,146.16,157.659)"/>
         <text
           x="109.812px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           (A
           <tspan x="122.172px 134.172px " y="157.659px 157.659px ">
             WC
           </tspan>
           )
         </text>
       </g>
     </g>
     <g id="P2.RRS2" transform="matrix(0.99842,0,0,1,652.286,653.147)">
       <g transform="matrix(0.41342,0,0,1.13603,5.81864,41.0254)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 216.163,104.352 199.627,104.352L48.684,104.352C32.148,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 32.148,48.614 48.684,48.614L199.627,48.614C216.163,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.42267,-0,-0,0.88026,-1594.35,-611.052)">
           <path
             d="M753.311,761.345L752.862,761.647L752.411,761.349"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M752.863,761.767L752.863,800.352C752.863,807.178 747.321,812.719 740.495,812.719L678.191,812.719C671.366,812.719 665.824,807.178 665.824,800.352L665.824,761.767C665.824,754.941 671.366,749.4 678.191,749.4L740.495,749.4C747.281,749.4 752.797,754.876 752.862,761.647"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-71.1331,-14.3271)">
         <text
           x="103.206px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Revise &
         </text>
         <text
           x="101.43px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Resubmit
         </text>
         <g transform="matrix(12,0,0,12,142.974,157.659)"/>
         <text
           x="112.998px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           (RRS)
         </text>
       </g>
     </g>
     <g id="P2.RRS" transform="matrix(0.99842,0,0,1,373.378,655.19)">
       <g transform="matrix(0.41342,0,0,1.13603,5.81864,41.0254)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 216.163,104.352 199.627,104.352L48.684,104.352C32.148,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 32.148,48.614 48.684,48.614L199.627,48.614C216.163,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(2.42267,-0,-0,0.88026,-918.647,-612.851)">
           <path
             d="M474.402,763.388L473.953,763.69L473.502,763.392"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M473.954,763.81L473.954,802.395C473.954,809.221 468.412,814.762 461.587,814.762L399.282,814.762C392.457,814.762 386.915,809.221 386.915,802.395L386.915,763.81C386.915,756.984 392.457,751.443 399.282,751.443L461.587,751.443C468.372,751.443 473.889,756.919 473.953,763.69"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-71.1331,-14.3271)">
         <text
           x="103.206px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Revise &
         </text>
         <text
           x="101.43px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Resubmit
         </text>
         <g transform="matrix(12,0,0,12,142.974,157.659)"/>
         <text
           x="112.998px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           (RRS)
         </text>
       </g>
     </g>
     <g id="P2.Form07" transform="matrix(0.99842,0,0,1,277.568,430.293)"  style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.860204,0,0,2.91314,-2.41847,-88.6395)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 213.043,104.352 192.663,104.352L55.648,104.352C35.269,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 35.269,48.614 55.648,48.614L192.663,48.614C213.043,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.343273,-320.376,-117.28)">
           <path
             d="M472.783,514.565L472.334,514.866L471.883,514.567"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M472.334,514.986L472.334,613.93C472.334,631.433 458.124,645.644 440.621,645.644L322.947,645.644C305.444,645.644 291.233,631.433 291.233,613.93L291.233,514.986C291.233,497.483 305.444,483.273 322.947,483.273L440.621,483.273C458.084,483.273 472.269,497.418 472.334,514.866"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 2,
               filter: hoveredId === SvgFormId.form07 ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.8874,-19.1206)">
         <text
           x="51.222px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           If T
           <tspan x="68.322px 75.21px " y="133.659px 133.659px ">
             en
           </tspan>
           ant V
           <tspan x="111.654px 118.098px " y="133.659px 133.659px ">
             ar
           </tspan>
           iation Request
         </text>
         <text
           x="58.326px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           (TVR) is r
           <tspan x="109.422px 116.31px " y="145.659px 145.659px ">
             eq
           </tspan>
           uir
           <tspan x="138.546px 145.434px " y="145.659px 145.659px ">
             ed
           </tspan>
           , T
           <tspan x="165.654px 172.542px " y="145.659px 145.659px ">
             en
           </tspan>
           ant
         </text>
         <text
           x="64.008px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           to submit for Landlor
           <tspan x="184.404px " y="157.659px ">
             d
           </tspan>
         </text>
         <g transform="matrix(12,0,0,12,193.428,169.659)"/>
         <text
           x="62.544px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Evaluation and Costing
         </text>
       </g>
       <g transform="matrix(1,0,0,1,13.4826,-44.0973)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           07
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-4.60541,46.1763)">
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           Refer to TVR
         </text>
         <g transform="matrix(16,0,0,16,157.994,149.659)"/>
         <text
           x="58.746px"
           y="149.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           Pr
           <tspan x="75.05px 84.81px " y="149.659px 149.659px ">
             oc
           </tspan>
           ess Flow
         </text>
       </g>
     </g>
     <g id="P2.Form05.5a.06" transform="matrix(0.99842,0,0,1,547.32,394.503)"  style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.994581,0,0,1.6249,-21.7087,-206.666)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.607,104.352 211.775,104.352L36.537,104.352C26.705,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.705,48.614 36.537,48.614L211.775,48.614C221.607,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.00704,-0,-0,0.615421,-529.346,-115.599)">
           <path
             d="M754.079,284.098L753.63,284.399L753.179,284.101"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M753.63,284.519L753.63,339.709C753.63,349.472 745.704,357.398 735.941,357.398L561.927,357.398C552.164,357.398 544.238,349.472 544.238,339.709L544.238,284.519C544.238,274.756 552.164,266.83 561.927,266.83L735.941,266.83C745.664,266.83 753.565,274.691 753.63,284.399"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-25.8219,-202.545)">
         <text
           x="44.664px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="50.22px 57.108px " y="133.659px 133.659px ">
             en
           </tspan>
           ant Submits MEP & ARCH
         </text>
         <g transform="matrix(12,0,0,12,206.208,145.659)"/>
         <text
           x="49.764px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Detail Design (DD Package)
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-15.6439,-224.392)">
         <g transform="matrix(16,0,0,16,175.386,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           05/5a, 06
         </text>
       </g>
     </g>
     <g id="P2.Form04" transform="matrix(0.99842,0,0,1,272.324,398.068)"  style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.969755,0,0,1.57046,-21.2439,-204.019)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.677,104.352 211.931,104.352L36.381,104.352C26.635,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.635,48.614 36.381,48.614L211.931,48.614C221.677,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.03282,-0,-0,0.636757,-259.356,-123.562)">
           <path
             d="M473.856,287.07L473.407,287.372L472.956,287.073"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M473.407,287.492L473.407,340.832C473.407,350.268 465.746,357.929 456.311,357.929L286.338,357.929C276.903,357.929 269.242,350.268 269.242,340.832L269.242,287.492C269.242,278.056 276.903,270.396 286.338,270.396L456.311,270.396C465.706,270.396 473.342,277.991 473.407,287.372"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 2,
               filter: hoveredId === SvgFormId.form04 ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-28.5994,-202.545)">
         <text
           x="84.768px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="90.324px 97.212px " y="133.659px 133.659px ">
             en
           </tspan>
           ant Submits
         </text>
         <g transform="matrix(12,0,0,12,173.094,145.659)"/>
         <text
           x="82.878px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Concept Design
         </text>
       </g>
       <g transform="matrix(1,0,0,1,12.1866,-224.392)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           04
         </text>
       </g>
     </g>
     <g id="P2.Form02" transform="matrix(0.99842,0,0,1,556.555,355.758)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.860204,0,0,1.57046,-2.41847,16.2753)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.669,104.352 209.682,104.352L38.629,104.352C27.643,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.643,48.614 38.629,48.614L209.682,48.614C220.669,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.636757,-645.216,-236.895)">
           <path
             d="M751.769,465.055L751.321,465.356L750.869,465.058"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M751.321,465.476L751.321,518.817C751.321,528.252 743.66,535.913 734.224,535.913L587.316,535.913C577.881,535.913 570.22,528.252 570.22,518.817L570.22,465.476C570.22,456.041 577.881,448.38 587.316,448.38L734.224,448.38C743.62,448.38 751.256,455.976 751.321,465.356"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 2,
               filter: hoveredId === SvgFormId.form02P2 ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.6904,13.7498)">
         <text
           x="59.88px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="65.436px 72.324px " y="133.659px 133.659px ">
             en
           </tspan>
           ant obtains appr
           <tspan x="172.536px 179.856px " y="133.659px 133.659px ">
             ov
           </tspan>
           al
         </text>
         <g transform="matrix(12,0,0,12,188.388,145.659)"/>
         <text
           x="67.584px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           of Fit Out Contractor
         </text>
       </g>
       <g transform="matrix(1,0,0,1,17.5856,-7.09729)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           02
         </text>
       </g>
     </g>
     <g id="P2.MEP.Meeting" transform="matrix(0.99842,0,0,1,556.77,468.245)">
       <g transform="matrix(0.860204,0,0,1.57046,-2.41847,16.2753)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.669,104.352 209.682,104.352L38.629,104.352C27.643,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.643,48.614 38.629,48.614L209.682,48.614C220.669,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.636757,-645.467,-308.522)">
           <path
             d="M751.985,577.542L751.536,577.844L751.085,577.545"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M751.537,577.964L751.537,631.304C751.537,640.74 743.876,648.401 734.44,648.401L587.532,648.401C578.097,648.401 570.436,640.74 570.436,631.304L570.436,577.964C570.436,568.528 578.097,560.867 587.532,560.867L734.44,560.867C743.836,560.867 751.472,568.463 751.536,577.844"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.6294,9.74983)">
         <text
           x="51.774px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="57.33px 64.65px " y="133.659px 133.659px ">
             {"o "}
           </tspan>
           discuss MEP Mandatory
         </text>
         <text
           x="71.664px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           & Fit Out Execution
         </text>
         <g transform="matrix(12,0,0,12,167.208,157.659)"/>
         <text
           x="88.764px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Requir
           <tspan x="125.664px 132.552px " y="157.659px 157.659px ">
             em
           </tspan>
           ents
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-6.10941,-11.0973)">
         <g transform="matrix(16,0,0,16,162.154,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           MEP Meeting
         </text>
       </g>
     </g>
     <g id="P1.KOM" transform="matrix(0.99842,0,0,1,7.95191,173.419)"
        style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.860204,0,0,1.57046,-2.41847,16.2753)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.669,104.352 209.682,104.352L38.629,104.352C27.643,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.643,48.614 38.629,48.614L209.682,48.614C220.669,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.636757,-6.44733,-120.789)">
           <path
             d="M203.167,282.715L202.718,283.017L202.267,282.719"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M202.718,283.137L202.718,336.478C202.718,345.913 195.058,353.574 185.622,353.574L38.714,353.574C29.278,353.574 21.617,345.913 21.617,336.478L21.617,283.137C21.617,273.701 29.278,266.041 38.714,266.041L185.622,266.041C195.018,266.041 202.653,273.636 202.718,283.017"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 1,
               filter: hoveredId === SvgFormId.kom ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.6834,22.7188)">
         <text
           x="71.232px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 12,
           }}
         >
           MOM Issued within
         </text>
         <g transform="matrix(12,0,0,12,163.332,145.659)"/>
         <text
           x="92.64px"
           y="145.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 12,
           }}
         >
           24-48 hours
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-10.2744,-12.5305)">
         <text
           x="50.852px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 16,
           }}
         >
           K
           <tspan x="61.588px 75.204px " y="133.659px 133.659px ">
             OM
           </tspan>
           {" Minutes of"}
         </text>
         <g transform="matrix(16,0,0,16,176.276,149.659)"/>
         <text
           x="51.732px"
           y="149.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 16,
           }}
         >
           Meeting (MOM)
         </text>
       </g>
     </g>
     <g id="header.sub.10" transform="matrix(0.99842,0,0,1,2725.14,23.0521)">
       <g
         id="hdrbox.kom"
         transform="matrix(1.59862,0,0,1.44243,-94.7407,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 225.18,104.352 219.751,104.352L28.561,104.352C23.131,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 23.131,48.614 28.561,48.614L219.751,48.614C225.18,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.626531,-0,-0,0.693273,-1648.12,-32.3767)">
           <path
             d="M2997.44,132.105L2996.99,132.406L2996.54,132.108"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2996.99,132.527L2996.99,181.519C2996.99,190.185 2989.95,197.221 2981.29,197.221L2676.13,197.221C2667.47,197.221 2660.43,190.185 2660.43,181.519L2660.43,132.527C2660.43,123.86 2667.47,116.824 2676.13,116.824L2981.29,116.824C2989.91,116.824 2996.93,123.795 2996.99,132.406"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-107.296,5.26729)">
         <g transform="matrix(14,0,0,14,265.198,133.659)"/>
         <text
           x="155.144px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           SHOP OPENING
         </text>
       </g>
     </g>
     <g id="header.sub.9" transform="matrix(1.0042,0,0,1,2411.03,23.2569)">
       <g
         id="hdrbox.kom1"
         transform="matrix(1.24052,0,0,1.44243,-44.4051,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 223.941,104.352 216.984,104.352L31.328,104.352C24.371,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 24.371,48.614 31.328,48.614L216.984,48.614C223.941,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.802745,-0,-0,0.693273,-1899.65,-32.5187)">
           <path
             d="M2652.89,132.31L2652.44,132.611L2651.99,132.313"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2652.44,132.731L2652.44,181.723C2652.44,190.39 2645.41,197.426 2636.74,197.426L2405.47,197.426C2396.8,197.426 2389.76,190.39 2389.76,181.723L2389.76,132.731C2389.76,124.065 2396.8,117.029 2405.47,117.029L2636.74,117.029C2645.37,117.029 2652.38,124 2652.44,132.611"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-100.992,-1.96371)">
         <text
           x="94.881px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           FINAL
           <tspan x="135.691px 139.191px " y="133.659px 133.659px ">
             {" I"}
           </tspan>
           NSPECTION & HANDO
           <tspan x="298.133px " y="133.659px ">
             V
           </tspan>
           ER
         </text>
         <g transform="matrix(14,0,0,14,302.018,147.659)"/>
         <text
           x="118.324px"
           y="147.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           T
           <tspan x="126.038px 137.952px " y="147.659px 147.659px ">
             {"O "}
           </tspan>
           FM/MALL
           <tspan x="206.664px 210.164px " y="147.659px 147.659px ">
             {" O"}
           </tspan>
           PERA
           <tspan x="258.184px 266.318px " y="147.659px 147.659px ">
             TI
           </tspan>
           ONS
         </text>
       </g>
     </g>
     <g id="header.sub.8" transform="matrix(0.99842,0,0,1,2144.07,24.7018)">
       <g
         id="hdrbox.kom2"
         transform="matrix(1.17317,0,0,1.44243,-43.1441,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 223.582,104.352 216.183,104.352L32.129,104.352C24.73,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 24.73,48.614 32.129,48.614L216.183,48.614C223.582,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.853742,-0,-0,0.693273,-1793.71,-33.5204)">
           <path
             d="M2370.37,133.754L2369.92,134.056L2369.47,133.758"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2369.92,134.176L2369.92,183.168C2369.92,191.835 2362.88,198.871 2354.21,198.871L2138.63,198.871C2129.96,198.871 2122.93,191.835 2122.93,183.168L2122.93,134.176C2122.93,125.51 2129.96,118.474 2138.63,118.474L2354.21,118.474C2362.84,118.474 2369.85,125.445 2369.92,134.056"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-107.317,5.26729)">
         <g transform="matrix(14,0,0,14,294.738,133.659)"/>
         <text
           x="125.604px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           A
           <tspan x="135.558px 145.89px " y="133.659px 133.659px ">
             UT
           </tspan>
           HORIT
           <tspan
             x="198.334px 207.364px 210.612px 220.818px "
             y="133.659px 133.659px 133.659px 133.659px "
           >
             Y AP
           </tspan>
           PRO
           <tspan
             x="259.766px 268.894px 279.1px "
             y="133.659px 133.659px 133.659px "
           >
             VAL
           </tspan>
           S
         </text>
       </g>
     </g>
     <g id="header.sub.7" transform="matrix(0.99842,0,0,1,1880.39,23.0069)">
       <g
         id="hdrbox.kom3"
         transform="matrix(1.17317,0,0,1.44243,-43.1441,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 223.582,104.352 216.183,104.352L32.129,104.352C24.73,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 24.73,48.614 32.129,48.614L216.183,48.614C223.582,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.853742,-0,-0,0.693273,-1568.59,-32.3454)">
           <path
             d="M2106.68,132.06L2106.24,132.361L2105.78,132.063"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2106.24,132.481L2106.24,181.473C2106.24,190.14 2099.2,197.176 2090.53,197.176L1874.95,197.176C1866.28,197.176 1859.25,190.14 1859.25,181.473L1859.25,132.481C1859.25,123.815 1866.28,116.779 1874.95,116.779L2090.53,116.779C2099.16,116.779 2106.17,123.75 2106.24,132.361"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-107.646,-1.73271)">
         <text
           x="131.939px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           TES
           <tspan x="156.663px 164.797px " y="133.659px 133.659px ">
             TI
           </tspan>
           {"NG & "}
           <tspan x="208.673px 216.807px " y="133.659px 133.659px ">
             TE
           </tspan>
           CHNIC
           <tspan x="270.833px " y="133.659px ">
             A
           </tspan>
           L
         </text>
         <g transform="matrix(14,0,0,14,253.403,147.659)"/>
         <text
           x="166.939px"
           y="147.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           INSPECTION
         </text>
       </g>
     </g>
     <g id="header.sub.6" transform="matrix(0.99842,0,0,1,1610.54,23.1944)">
       <g
         id="hdrbox.kom4"
         transform="matrix(1.34512,0,0,1.44243,-66.1304,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 224.35,104.352 217.896,104.352L30.415,104.352C23.962,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 23.962,48.614 30.415,48.614L217.896,48.614C224.35,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.744602,-0,-0,0.693273,-1150.05,-32.4754)">
           <path
             d="M1853.3,132.247L1852.85,132.549L1852.4,132.25"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1852.85,132.669L1852.85,181.661C1852.85,190.327 1845.81,197.364 1837.14,197.364L1585.36,197.364C1576.69,197.364 1569.65,190.327 1569.65,181.661L1569.65,132.669C1569.65,124.002 1576.69,116.966 1585.36,116.966L1837.14,116.966C1845.77,116.966 1852.78,123.937 1852.85,132.549"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-109.353,5.26729)">
         <g transform="matrix(14,0,0,14,261.432,133.659)"/>
         <text
           x="158.91px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           FIT
           <tspan x="179.224px 182.724px " y="133.659px 133.659px ">
             {" O"}
           </tspan>
           UT
           <tspan
             x="212.768px 216.1px 230.282px "
             y="133.659px 133.659px 133.659px "
           >
             {" WO"}
           </tspan>
           RK
         </text>
       </g>
     </g>
     <g id="header.sub.5" transform="matrix(0.99842,0,0,1,1306.33,23.1025)">
       <g
         id="hdrbox.kom5"
         transform="matrix(1.34512,0,0,1.44243,-66.1304,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 224.35,104.352 217.896,104.352L30.415,104.352C23.962,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 23.962,48.614 30.415,48.614L217.896,48.614C224.35,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.744602,-0,-0,0.693273,-923.537,-32.4116)">
           <path
             d="M1549.09,132.155L1548.64,132.457L1548.19,132.159"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1548.65,132.577L1548.65,181.569C1548.65,190.236 1541.61,197.272 1532.94,197.272L1281.16,197.272C1272.49,197.272 1265.45,190.236 1265.45,181.569L1265.45,132.577C1265.45,123.91 1272.49,116.874 1281.16,116.874L1532.94,116.874C1541.57,116.874 1548.58,123.845 1548.64,132.457"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-109.353,5.26729)">
         <g transform="matrix(14,0,0,14,318.489,133.659)"/>
         <text
           x="101.853px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           SITE MOBILIZA
           <tspan x="203.829px 211.963px " y="133.659px 133.659px ">
             TI
           </tspan>
           {"ON "}
           <tspan x="242.637px 252.843px " y="133.659px 133.659px ">
             AP
           </tspan>
           PRO
           <tspan
             x="291.791px 300.919px 311.125px "
             y="133.659px 133.659px 133.659px "
           >
             VAL
           </tspan>
         </text>
       </g>
     </g>
     <g id="header.sub.4" transform="matrix(0.99842,0,0,1,919.727,22.5157)">
       <g
         id="hdrbox.kom6"
         transform="matrix(1.97957,0,0,1.44243,-136.117,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 226.029,104.352 221.644,104.352L26.668,104.352C22.283,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 22.283,48.614 26.668,48.614L221.644,48.614C226.029,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.505959,-0,-0,0.693273,-396.583,-32.0049)">
           <path
             d="M1238.04,131.568L1237.59,131.87L1237.14,131.572"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1237.6,131.99L1237.6,180.982C1237.6,189.649 1230.56,196.685 1221.89,196.685L836.533,196.685C827.866,196.685 820.83,189.649 820.83,180.982L820.83,131.99C820.83,123.324 827.866,116.288 836.533,116.288L1221.89,116.288C1230.52,116.288 1237.53,123.259 1237.59,131.87"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-99.9035,-8.73271)">
         <text
           x="151.553px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           APPLIC
           <tspan
             x="201.071px 210.437px 218.571px "
             y="133.659px 133.659px 133.659px "
           >
             ATI
           </tspan>
           {"ON "}
           <tspan x="249.161px " y="133.659px ">
             T
           </tspan>
           O
         </text>
         <text
           x="29.564px"
           y="147.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           A
           <tspan x="39.518px 49.85px " y="147.659px 147.659px ">
             UT
           </tspan>
           HORIT
           <tspan
             x="102.294px 110.568px 114.348px 117.848px "
             y="147.659px 147.659px 147.659px 147.659px "
           >
             Y, U
           </tspan>
           NIT
           <tspan x="151.49px 154.99px " y="147.659px 147.659px ">
             {" H"}
           </tspan>
           ANDO
           <tspan x="209.534px " y="147.659px ">
             V
           </tspan>
           ER & PRE-MOBILIZA
           <tspan x="355.218px 363.352px " y="147.659px 147.659px ">
             TI
           </tspan>
           ON
         </text>
         <g transform="matrix(14,0,0,14,248.097,161.659)"/>
         <text
           x="172.245px"
           y="161.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           APPRO
           <tspan
             x="221.399px 230.527px 240.733px "
             y="161.659px 161.659px 161.659px "
           >
             VAL
           </tspan>
         </text>
       </g>
     </g>
     <g id="header.sub.3" transform="matrix(0.99842,0,0,1,541.659,23.2594)">
       <g
         id="hdrbox.kom7"
         transform="matrix(1.28764,0,0,1.44243,-36.0756,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 224.116,104.352 217.375,104.352L30.937,104.352C24.196,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 24.196,48.614 30.937,48.614L217.375,48.614C224.116,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.777844,-0,-0,0.693273,-393.309,-32.5204)">
           <path
             d="M801.249,132.312L800.8,132.614L800.349,132.315"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M800.801,132.734L800.801,181.726C800.801,190.392 793.765,197.429 785.098,197.429L545.413,197.429C536.747,197.429 529.711,190.392 529.711,181.726L529.711,132.734C529.711,124.067 536.747,117.031 545.413,117.031L785.098,117.031C793.724,117.031 800.736,124.002 800.8,132.614"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-85.7699,-1.73271)">
         <text
           x="103.057px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           B.
           <tspan x="116.147px 119.647px " y="133.659px 133.659px ">
             {" M"}
           </tspan>
           {"EP & "}
           <tspan x="168.157px 178.363px " y="133.659px 133.659px ">
             AR
           </tspan>
           CH DET
           <tspan
             x="238.213px 248.419px 252.871px 259.899px 263.399px "
             y="133.659px 133.659px 133.659px 133.659px 133.659px "
           >
             AIL D
           </tspan>
           ESIGN
         </text>
         <g transform="matrix(14,0,0,14,330.774,147.659)"/>
         <text
           x="89.568px"
           y="147.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           SUBMISSION REVIEW
           <tspan x="237.24px " y="147.659px "/>
           {"& "}
           <tspan x="254.922px 265.128px " y="147.659px 147.659px ">
             AP
           </tspan>
           PRO
           <tspan
             x="304.076px 313.204px 323.41px "
             y="147.659px 147.659px 147.659px "
           >
             VAL
           </tspan>
         </text>
       </g>
     </g>
     <g id="header.sub.2" transform="matrix(0.99842,0,0,1,264.458,23.5647)">
       <g
         id="hdrbox.kom8"
         transform="matrix(1.28764,0,0,1.44243,-36.0756,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 224.116,104.352 217.375,104.352L30.937,104.352C24.196,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 24.196,48.614 30.937,48.614L217.375,48.614C224.116,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.777844,-0,-0,0.693273,-177.69,-32.7321)">
           <path
             d="M524.048,132.617L523.599,132.919L523.148,132.621"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M523.599,133.039L523.599,182.031C523.599,190.698 516.563,197.734 507.897,197.734L268.212,197.734C259.545,197.734 252.509,190.698 252.509,182.031L252.509,133.039C252.509,124.373 259.545,117.337 268.212,117.337L507.897,117.337C516.523,117.337 523.534,124.308 523.599,132.919"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-85.7699,-1.73271)">
         <text
           x="92.396px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           A.
           <tspan
             x="106.382px 109.882px 119.458px "
             y="133.659px 133.659px 133.659px "
           >
             {" CO"}
           </tspan>
           NCEPT
           <tspan x="177.348px 180.848px " y="133.659px 133.659px ">
             {" D"}
           </tspan>
           ESIGN SUBMISSION
         </text>
         <g transform="matrix(14,0,0,14,284.168,147.659)"/>
         <text
           x="136.174px"
           y="147.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 14,
           }}
         >
           REVIEW
           <tspan x="190.634px " y="147.659px "/>
           {"& "}
           <tspan x="208.316px 218.522px " y="147.659px 147.659px ">
             AP
           </tspan>
           PRO
           <tspan
             x="257.47px 266.598px 276.804px "
             y="147.659px 147.659px 147.659px "
           >
             VAL
           </tspan>
         </text>
       </g>
     </g>
     <g id="header.sub.1" transform="matrix(0.99842,0,0,1,-0.208709,23.3164)">
       <g
         id="hdrbox.kom9"
         transform="matrix(1.02814,0,0,1.44243,-4.84137,23.6491)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.734,104.352 214.292,104.352L34.02,104.352C25.577,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 25.577,48.614 34.02,48.614L214.292,48.614C222.734,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(201,201,201)",
           }}
         />
         <g transform="matrix(0.974172,-0,-0,0.693273,4.91219,-32.56)">
           <path
             d="M231.082,132.369L230.633,132.671L230.182,132.372"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M230.633,132.791L230.633,181.783C230.633,190.45 223.597,197.486 214.931,197.486L29.88,197.486C21.213,197.486 14.177,190.45 14.177,181.783L14.177,132.791C14.177,124.124 21.213,117.088 29.88,117.088L214.931,117.088C223.557,117.088 230.568,124.059 230.633,132.671"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-21.9783,6.68329)">
         <g transform="matrix(18,0,0,18,230.718,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           KICK
           <tspan x="102.378px " y="133.659px "/>
           OFF MEETING
         </text>
       </g>
     </g>
     <g id="header.main.5" transform="matrix(1,0,0,1,2437.68,12.3562)">
       <g
         id="hdrbox.initiation.phase"
         transform="matrix(4.12359,0,0,1.09289,-388.422,-20.3775)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 228.296,104.352 226.704,104.352L21.608,104.352C20.016,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 20.016,48.614 21.608,48.614L226.704,48.614C228.296,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(219,219,219)",
           }}
         />
         <g transform="matrix(0.242507,-0,-0,0.915002,-496.96,7.33947)">
           <path
             d="M2996.43,56.584L2995.99,56.886L2995.53,56.588"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2995.99,57.006L2995.99,94.126C2995.99,100.693 2990.66,106.024 2984.09,106.024L2138.36,106.024C2131.8,106.024 2126.46,100.693 2126.46,94.126L2126.46,57.006C2126.46,50.44 2131.8,45.109 2138.36,45.109L2984.09,45.109C2990.62,45.109 2995.92,50.375 2995.99,56.886"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-17.6949,-63.8161)">
         <g transform="matrix(18,0,0,18,223.698,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           5.
           <tspan x="75.234px 79.734px " y="133.659px 133.659px ">
             {" C"}
           </tspan>
           lose-Out Phase
         </text>
       </g>
     </g>
     <g id="header.main.4" transform="matrix(1,0,0,1,1711.82,-50.472)">
       <g
         id="hdrbox.initiation.phase1"
         transform="matrix(2.54175,0,0,1.09289,-190.741,41.4397)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 227.491,104.352 224.908,104.352L23.404,104.352C20.82,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 20.82,48.614 23.404,48.614L224.908,48.614C227.491,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(219,219,219)",
           }}
         />
         <g transform="matrix(0.393429,-0,-0,0.915002,-598.437,8.2646)">
           <path
             d="M2105.08,55.573L2104.64,55.875L2104.18,55.577"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2104.64,55.995L2104.64,93.115C2104.64,99.682 2099.3,105.013 2092.74,105.013L1580.56,105.013C1574,105.013 1568.67,99.682 1568.67,93.115L1568.67,55.995C1568.67,49.429 1574,44.098 1580.56,44.098L2092.74,44.098C2099.26,44.098 2104.57,49.364 2104.64,55.875"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-9.37028,-1.99893)">
         <g transform="matrix(18,0,0,18,209.892,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           4.
           <tspan x="75.234px 79.734px " y="133.659px 133.659px ">
             {" D"}
           </tspan>
           elivery Phase
         </text>
       </g>
     </g>
     <g id="header.main.3" transform="matrix(1,0,0,1,1064,-50.6665)">
       <g
         id="hdrbox.initiation.phase2"
         transform="matrix(3.44988,0,0,1.09289,-307.728,41.4397)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 228.043,104.352 226.14,104.352L22.172,104.352C20.268,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 20.268,48.614 22.172,48.614L226.14,48.614C228.043,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(219,219,219)",
           }}
         />
         <g transform="matrix(0.289865,-0,-0,0.915002,-219.217,8.44257)">
           <path
             d="M1548.78,55.378L1548.33,55.681L1547.88,55.383"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1548.33,55.801L1548.33,92.921C1548.33,99.487 1543,104.818 1536.43,104.818L832.762,104.818C826.196,104.818 820.865,99.487 820.865,92.921L820.865,55.801C820.865,49.234 826.196,43.903 832.762,43.903L1536.43,43.903C1542.96,43.903 1548.26,49.169 1548.33,55.681"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-31.9399,-1.99893)">
         <g transform="matrix(18,0,0,18,246.432,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           3.
           <tspan x="75.234px 79.734px " y="133.659px 133.659px ">
             {" M"}
           </tspan>
           obiliza
           <tspan x="155.406px " y="133.659px ">
             t
           </tspan>
           ion Phase
         </text>
       </g>
     </g>
     <g id="header.main.2" transform="matrix(1,0,0,1,396.989,-49.3611)">
       <g
         id="hdrbox.initiation.phase3"
         transform="matrix(2.59815,0,0,1.09289,-193.852,41.4397)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 227.537,104.352 225.01,104.352L23.302,104.352C20.775,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 20.775,48.614 23.302,48.614L225.01,48.614C227.537,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(219,219,219)",
           }}
         />
         <g transform="matrix(0.38489,-0,-0,0.915002,-78.1851,7.24811)">
           <path
             d="M800.09,56.684L799.642,56.986L799.19,56.688"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M799.642,57.106L799.642,94.226C799.642,100.793 794.311,106.124 787.745,106.124L263.679,106.124C257.113,106.124 251.782,100.793 251.782,94.226L251.782,57.106C251.782,50.54 257.113,45.209 263.679,45.209L787.745,45.209C794.271,45.209 799.577,50.475 799.642,56.986"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-11.625,-1.93593)">
         <g transform="matrix(18,0,0,18,197.688,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           2.
           <tspan x="75.234px 79.734px " y="133.659px 133.659px ">
             {" D"}
           </tspan>
           esign Phase
         </text>
       </g>
     </g>
     <g id="header.main.1" transform="matrix(1,0,0,1,-0.272166,-49.3729)">
       <g
         id="hdrbox.initiation.phase4"
         transform="matrix(1.02651,0,0,1.09289,-4.13235,41.4397)"
       >
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 224.395,104.352 217.999,104.352L30.313,104.352C23.916,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 23.916,48.614 30.313,48.614L217.999,48.614C224.395,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(219,219,219)",
           }}
         />
         <g transform="matrix(0.974172,-0,-0,0.915002,4.29076,7.25893)">
           <path
             d="M231.719,56.672L231.271,56.974L230.819,56.676"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M231.271,57.094L231.271,94.214C231.271,100.781 225.94,106.112 219.374,106.112L26.712,106.112C20.146,106.112 14.815,100.781 14.815,94.214L14.815,57.094C14.815,50.528 20.146,45.197 26.712,45.197L219.374,45.197C225.9,45.197 231.206,50.463 231.271,56.974"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-11.625,-1.93593)">
         <g transform="matrix(18,0,0,18,214.932,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           1.
           <tspan x="75.234px 79.734px " y="133.659px 133.659px ">
             {" I"}
           </tspan>
           nitia
           <tspan x="123.906px " y="133.659px ">
             t
           </tspan>
           ion Phase
         </text>
       </g>
     </g>
     <g id="start" transform="matrix(1,0,0,1,-147.475,7.62716)">
       <g transform="matrix(1.39848,0,0,1.36337,132.139,-308.162)">
         <ellipse
           cx={94.058}
           cy={863.108}
           rx={52.029}
           ry={52.322}
           style={{
             fill: "rgb(246,175,174)",
             stroke: "rgb(117,117,117)",
             strokeWidth: "2.17px",
             strokeMiterlimit: 2,
           }}
         />
       </g>
       <g transform="matrix(1,0,0,1,5.52682,-14.4887)">
         <g transform="matrix(18,0,0,18,285.6,861.012)"/>
         <text
           x="230.52px"
           y="861.012px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           S
           <tspan
             x="240.924px 250.302px 263.424px 275.142px "
             y="861.012px 861.012px 861.012px 861.012px "
           >
             TART
           </tspan>
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-25.4532,9.38431)">
         <text
           x="239.308px"
           y="861.012px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 12,
           }}
         >
           Kick Of
           <tspan
             x="281.788px 286.444px 289.444px "
             y="861.012px 861.012px 861.012px "
           >
             f M
           </tspan>
           eeting
         </text>
         <text
           x="255.508px"
           y="873.012px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 12,
           }}
         >
           (K
           <tspan x="267.664px 277.876px " y="873.012px 873.012px ">
             OM
           </tspan>
           ) with
         </text>
         <g transform="matrix(12,0,0,12,342.526,885.012)"/>
         <text
           x="235.294px"
           y="885.012px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 12,
           }}
         >
           T
           <tspan x="241.114px 248.266px " y="885.012px 885.012px ">
             en
           </tspan>
           ant & Designer
         </text>
       </g>
     </g>
     <g id="store.opening" transform="matrix(1,0,0,1,2435.48,-52.9172)">
       <g transform="matrix(1.39848,0,0,1.36337,132.139,-308.162)">
         <ellipse
           cx={94.058}
           cy={863.108}
           rx={52.029}
           ry={52.322}
           style={{
             fill: "rgb(246,175,174)",
             stroke: "rgb(117,117,117)",
             strokeWidth: "2.17px",
             strokeMiterlimit: 2,
           }}
         />
       </g>
       <g transform="matrix(1,0,0,1,-9.48518,4.93294)">
         <text
           x="244.155px"
           y="861.012px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           S
           <tspan
             x="254.559px 264.477px 279.795px "
             y="861.012px 861.012px 861.012px "
           >
             TOR
           </tspan>
           E
         </text>
         <g transform="matrix(18,0,0,18,316.29,879.012)"/>
         <text
           x="230.52px"
           y="879.012px"
           style={{
             fontFamily: "'AvenirNext-Bold', 'Avenir Next', sans-serif",
             fontWeight: 700,
             fontSize: 18,
           }}
         >
           OPENING
         </text>
       </g>
     </g>
     <g id="P1.Form03" transform="matrix(0.99842,0,0,0.99842,9.15897,276.326)"  style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.860204,0,0,1.57046,-2.41847,16.2753)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.683,104.352 209.714,104.352L38.598,104.352C27.629,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.629,48.614 38.598,48.614L209.714,48.614C220.683,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.637764,-7.85278,-186.594)">
           <path
             d="M204.374,385.449L203.925,385.751L203.474,385.452"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M203.925,385.871L203.925,439.127C203.925,448.548 196.277,456.197 186.856,456.197L39.894,456.197C30.473,456.197 22.824,448.548 22.824,439.127L22.824,385.871C22.824,376.45 30.473,368.802 39.894,368.802L186.856,368.802C196.237,368.802 203.86,376.385 203.925,385.751"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 2,
               filter: hoveredId === SvgFormId.form03 ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.9354,14.7498)">
         <text
           x="53.34px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Fit-out Milestone Dates as
         </text>
         <g transform="matrix(12,0,0,12,189.312,145.659)"/>
         <text
           x="66.66px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           per Lease Agr
           <tspan x="146.436px 153.324px " y="145.659px 145.659px ">
             ee
           </tspan>
           ment
         </text>
       </g>
       <g transform="matrix(1,0,0,1,17.5996,-7.09729)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           03
         </text>
       </g>
     </g>
     <g id="P1.Form02" transform="matrix(0.99842,0,0,1,9.47075,381.795)"  style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.860204,0,0,1.57046,-2.41847,16.2753)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.669,104.352 209.682,104.352L38.629,104.352C27.643,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.643,48.614 38.629,48.614L209.682,48.614C220.669,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.636757,-8.2158,-253.474)">
           <path
             d="M204.686,491.092L204.237,491.394L203.786,491.095"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M204.237,491.514L204.237,544.854C204.237,554.29 196.577,561.951 187.141,561.951L40.233,561.951C30.797,561.951 23.136,554.29 23.136,544.854L23.136,491.514C23.136,482.078 30.797,474.417 40.233,474.417L187.141,474.417C196.536,474.417 204.172,482.013 204.237,491.394"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 2,
               filter: hoveredId === SvgFormId.form02 ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.6904,13.7498)">
         <text
           x="70.884px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="76.44px 83.328px " y="133.659px 133.659px ">
             en
           </tspan>
           ant Pr
           <tspan x="124.212px 131.532px " y="133.659px 133.659px ">
             oj
           </tspan>
           ect T
           <tspan x="161.316px 168.204px " y="133.659px 133.659px ">
             ea
           </tspan>
           m
         </text>
         <g transform="matrix(12,0,0,12,195.312,145.659)"/>
         <text
           x="60.66px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Nomination & Appr
           <tspan x="171.756px 179.076px " y="145.659px 145.659px ">
             ov
           </tspan>
           al
         </text>
       </g>
       <g transform="matrix(1,0,0,1,17.5856,-7.09729)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           02
         </text>
       </g>
     </g>
     <g id="P1.Form01a" transform="matrix(0.99842,0,0,1,10.2635,485.844)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.860204,0,0,1.57046,-2.41847,16.2753)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.669,104.352 209.682,104.352L38.629,104.352C27.643,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.643,48.614 38.629,48.614L209.682,48.614C220.669,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.636757,-9.13889,-319.728)">
           <path
             d="M205.479,595.14L205.03,595.442L204.579,595.143"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M205.03,595.562L205.03,648.902C205.03,658.338 197.369,665.999 187.934,665.999L41.025,665.999C31.59,665.999 23.929,658.338 23.929,648.902L23.929,595.562C23.929,586.126 31.59,578.466 41.025,578.466L187.934,578.466C197.329,578.466 204.965,586.061 205.03,595.442"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 2,
               filter: hoveredId === SvgFormId.form01a ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.6904,13.7498)">
         <text
           x="60.774px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="66.33px 73.218px " y="133.659px 133.659px ">
             en
           </tspan>
           ant to Acknowledge
         </text>
         <g transform="matrix(12,0,0,12,192.066,145.659)"/>
         <text
           x="63.906px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Receipt of Infor
           <tspan x="152.97px 163.41px " y="145.659px 145.659px ">
             ma
           </tspan>
           tion
         </text>
       </g>
       <g transform="matrix(1,0,0,1,17.5856,-7.09729)">
         <g transform="matrix(16,0,0,16,130.986,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           01a
         </text>
       </g>
     </g>
     <g id="P1.Form01" transform="matrix(0.99842,0,0,1,9.5113,588.867)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(0.860204,0,0,1.94982,-2.41847,-2.16712)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 218.514,104.352 204.874,104.352L43.438,104.352C29.797,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 29.797,48.614 43.438,48.614L204.874,48.614C218.514,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.16436,-0,-0,0.512867,-8.26302,-300.899)">
           <path
             d="M204.727,702.294L204.277,702.595L203.827,702.296"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M204.278,702.715L204.278,768.94C204.278,780.655 194.767,790.167 183.051,790.167L44.403,790.167C32.688,790.167 23.177,780.655 23.177,768.94L23.177,702.715C23.177,691 32.688,681.489 44.403,681.489L183.051,681.489C194.726,681.489 204.213,690.935 204.277,702.595"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "2px",
               strokeMiterlimit: 2,
               filter: hoveredId === SvgFormId.form01 ? 'url(#highlight)' : 'none',
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-23.3754,14.7498)">
         <g transform="matrix(12,0,0,12,116.1,133.659)"/>
         <g transform="matrix(12,0,0,12,120.54,133.659)"/>
         <text
           x="55.224px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           {"Lease Noti\uFB01cation of Unit"}
         </text>
         <text
           x="59.226px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="64.782px 71.67px " y="145.659px 145.659px ">
             en
           </tspan>
           ancy (KOM arranged
         </text>
         <text
           x="58.686px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           within 24-48 hours, RDD
         </text>
         <g transform="matrix(12,0,0,12,170.874,169.659)"/>
         <text
           x="85.098px"
           y="169.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           docs pr
           <tspan x="127.098px 133.986px " y="169.659px 169.659px ">
             ep
           </tspan>
           ar
           <tspan x="152.658px 159.546px " y="169.659px 169.659px ">
             ed
           </tspan>
           )
         </text>
       </g>
       <g transform="matrix(1,0,0,1,18.3626,-7.09729)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           01
         </text>
       </g>
     </g>
     <g
       id="P4.inspections.rec"
       transform="matrix(1.00134,0,0,1.00772,1664.38,543.988)"
     >
       <g transform="matrix(1.03021,0,0,1.84407,-95.4066,-217.321)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.802,104.352 209.978,104.352L38.334,104.352C27.51,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.51,48.614 38.334,48.614L209.978,48.614C220.802,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.96938,-0,-0,0.538125,-1520.81,-174.885)">
           <path
             d="M1806.13,435.139L1805.69,435.44L1805.24,435.141"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1805.69,435.56L1805.69,498.677C1805.69,509.842 1796.62,518.907 1785.46,518.907L1608.39,518.907C1597.23,518.907 1588.16,509.842 1588.16,498.677L1588.16,435.56C1588.16,424.395 1597.23,415.33 1608.39,415.33L1785.46,415.33C1796.58,415.33 1805.62,424.33 1805.69,435.44"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-95.1627,-212.844)">
         <text
           x="45.198px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           All inspections r
           <tspan x="135.666px 142.554px " y="133.659px 133.659px ">
             ec
           </tspan>
           or
           <tspan x="160.326px 167.886px " y="133.659px 133.659px ">
             de
           </tspan>
           d with
         </text>
         <g transform="matrix(12,0,0,12,205.08,145.659)"/>
         <text
           x="50.892px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           completed/signed For
           <tspan x="176.88px 187.32px " y="145.659px 145.659px ">
             {"m "}
           </tspan>
           10
         </text>
       </g>
     </g>
     <g id="P4.form11" transform="matrix(0.99842,0,0,1,1664.03,471.093)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.03152,0,0,1.84275,-88.4009,6.13071)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 220.861,104.352 210.11,104.352L38.201,104.352C27.451,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 27.451,48.614 38.201,48.614L210.11,48.614C220.861,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.970974,-0,-0,0.542666,-1530.03,-258.973)">
           <path
             d="M1812.67,586.447L1812.22,586.748L1811.77,586.449"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M1812.22,586.868L1812.22,649.457C1812.22,660.529 1803.23,669.518 1792.16,669.518L1615.11,669.518C1604.04,669.518 1595.05,660.529 1595.05,649.457L1595.05,586.868C1595.05,575.796 1604.04,566.808 1615.11,566.808L1792.16,566.808C1803.19,566.808 1812.16,575.732 1812.22,586.748"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-88.2034,28.2319)">
         <text
           x="54.426px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Ceiling Closur
           <tspan x="132.666px 139.554px " y="133.659px 133.659px ">
             {"e "}
           </tspan>
           Inspection
         </text>
         <g transform="matrix(12,0,0,12,167.418,145.659)"/>
         <text
           x="88.554px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Report Issued
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-50.2454,4.97674)">
         <g transform="matrix(16,0,0,16,122.394,133.659)"/>
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           11
         </text>
       </g>
     </g>
     <g id="P5.req.auth.app" transform="matrix(0.99842,0,0,1,2189.79,589.036)">
       <g transform="matrix(1.03066,0,0,4.09013,-89.7767,-328.885)">
         <path
           d="M229.589,58.976L229.589,93.99C229.589,99.709 211.134,104.352 188.404,104.352L59.908,104.352C37.177,104.352 18.723,99.709 18.723,93.99L18.723,58.976C18.723,53.257 37.177,48.614 59.908,48.614L188.404,48.614C211.134,48.614 229.589,53.257 229.589,58.976Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.97179,-0,-0,0.244491,-2040.91,-63.6046)">
           <path
             d="M2336.85,500.949L2336.41,501.25L2335.95,500.95"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2336.41,501.37L2336.41,644.582C2336.41,667.972 2317.41,686.962 2294.02,686.962L2161.8,686.962C2138.41,686.962 2119.42,667.972 2119.42,644.582L2119.42,501.37C2119.42,477.979 2138.41,458.989 2161.8,458.989L2294.02,458.989C2317.38,458.989 2336.34,477.914 2336.41,501.25"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-99.4495,-181.986)">
         <text
           x="60.379px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Civil Defense - FLS
         </text>
         <text
           x="60.379px"
           y="149.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Civil Defense - LPG
         </text>
         <text
           x="60.379px"
           y="165.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Municipality Food Contr
           <tspan x="204.811px 212.131px " y="165.659px 165.659px ">
             ol
           </tspan>
         </text>
         <text
           x="60.379px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Health Department
         </text>
         <text
           x="60.379px"
           y="197.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Central Bank
         </text>
         <text
           x="60.379px"
           y="213.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - CID
         </text>
         <g transform="matrix(12,0,0,12,194.119,229.659)"/>
         <text
           x="60.379px"
           y="229.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           - Economic Department
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-96.2308,-222.514)">
         <text
           x="58.746px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 14,
           }}
         >
           Requir
           <tspan x="101.796px 109.832px " y="133.659px 133.659px ">
             ed
           </tspan>
           {" Authority"}
         </text>
         <g transform="matrix(14,0,0,14,210.464,147.659)"/>
         <text
           x="58.746px"
           y="147.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 14,
           }}
         >
           appr
           <tspan x="89.35px 97.89px " y="147.659px 147.659px ">
             ov
           </tspan>
           al as applicable:
         </text>
       </g>
     </g>
     <g id="P4.form16.17" transform="matrix(0.99842,0,0,1,2467.7,427.764)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.03286,0,0,2.25532,-88.523,-150.131)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 218.921,104.352 205.78,104.352L42.532,104.352C29.391,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 29.391,48.614 42.532,48.614L205.78,48.614C218.921,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(0.969716,-0,-0,0.443396,-2307.27,-123.101)">
           <path
             d="M2616.53,411.404L2616.08,411.705L2615.63,411.406"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2616.08,411.825L2616.08,488.427C2616.08,501.978 2605.08,512.979 2591.53,512.979L2423.18,512.979C2409.63,512.979 2398.63,501.978 2398.63,488.427L2398.63,411.825C2398.63,398.275 2409.63,387.273 2423.18,387.273L2591.53,387.273C2605.04,387.273 2616.01,398.21 2616.08,411.705"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-87.5261,-92.626)">
         <text
           x="45.552px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Inspection Report issued and
         </text>
         <text
           x="46.428px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           defects addr
           <tspan x="118.212px 125.1px " y="145.659px 145.659px ">
             es
           </tspan>
           sed by T
           <tspan x="177.552px 184.44px " y="145.659px 145.659px ">
             en
           </tspan>
           ant
         </text>
         <g transform="matrix(12,0,0,12,200.868,157.659)"/>
         <text
           x="55.104px"
           y="157.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           for pr
           <tspan x="87.528px 94.416px " y="157.659px 157.659px ">
             e-
           </tspan>
           opening clearance
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-80.1412,-161.395)">
         <text
           x="58.746px"
           y="149.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           Final Inspection
         </text>
         <text
           x="58.746px"
           y="165.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="165.659px 165.659px ">
             {"m "}
           </tspan>
           16 - ARCH
         </text>
         <g transform="matrix(16,0,0,16,171.866,181.659)"/>
         <text
           x="58.746px"
           y="181.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="84.794px 98.714px " y="181.659px 181.659px ">
             {"m "}
           </tspan>
           17 - MEP
         </text>
       </g>
     </g>
     <g id="P5.form18" transform="matrix(0.918087,0,0,1,2477.82,677.135)" style={{cursor: 'pointer'}} onClick={handleClick}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}>
       <g transform="matrix(1.10046,0,0,1.4514,-102.544,-187.379)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.581,104.352 213.95,104.352L34.362,104.352C25.731,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 25.731,48.614 34.362,48.614L213.95,48.614C222.581,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.989789,-0,-0,0.688992,-2359.34,-337.437)">
           <path
             d="M2616.09,575.692L2615.64,575.994L2615.18,575.696"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2615.64,576.114L2615.64,625.41C2615.64,634.131 2608.56,641.211 2599.84,641.211L2418.4,641.211C2409.68,641.211 2402.6,634.131 2402.6,625.41L2402.6,576.114C2402.6,567.394 2409.68,560.314 2418.4,560.314L2599.84,560.314C2608.52,560.314 2615.57,567.329 2615.64,575.994"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-94.1495,-217.697)">
         <g transform="matrix(16,0,0,16,159.81,133.659)"/>
         <text
           x="96.162px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 16,
           }}
         >
           For
           <tspan x="122.21px 136.13px " y="133.659px 133.659px ">
             {"m "}
           </tspan>
           18
         </text>
       </g>
       <g transform="matrix(1,0,0,1,-93.7995,-193.855)">
         <g transform="matrix(12,0,0,12,232.842,133.659)"/>
         <text
           x="23.13px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="28.686px 35.574px " y="133.659px 133.659px ">
             en
           </tspan>
           ant submits Close-out Documents
         </text>
       </g>
     </g>
     <g
       id="P5.outsanding.pen"
       transform="matrix(0.918087,0,0,1,2472.91,779.058)"
     >
       <g transform="matrix(1.10046,0,0,0.85526,-94.7641,-159.547)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 225.459,104.352 220.373,104.352L27.939,104.352C22.852,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 22.852,48.614 27.939,48.614L220.373,48.614C225.459,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(0.989789,-0,-0,1.16923,-2361.54,-724.353)">
           <path
             d="M2618.31,669.976L2617.86,670.279L2617.41,669.982"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2617.86,670.399L2617.86,699.448C2617.86,704.586 2613.69,708.758 2608.55,708.758L2414.13,708.758C2408.99,708.758 2404.82,704.586 2404.82,699.448L2404.82,670.399C2404.82,665.26 2408.99,661.088 2414.13,661.088L2608.55,661.088C2613.65,661.088 2617.8,665.195 2617.86,670.279"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-86.2901,-230.698)">
         <text
           x="47.676px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="53.232px 60.12px " y="133.659px 133.659px ">
             en
           </tspan>
           ant to settle outstanding
         </text>
         <g transform="matrix(12,0,0,12,210.534,145.659)"/>
         <text
           x="45.438px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Payments & Penalties (if any)
         </text>
       </g>
     </g>
     <g id="P5.ptt" transform="matrix(0.99842,0,0,1,2876.55,420.235)">
       <g transform="matrix(0.812176,0,0,1.30165,-120.584,-104.937)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.759,104.352 212.114,104.352L36.198,104.352C26.553,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.553,48.614 36.198,48.614L212.114,48.614C221.759,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.23321,-0,-0,0.768254,-3398.92,-242.229)">
           <path
             d="M2942.78,392.325L2942.33,392.627L2941.88,392.329"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2942.33,392.747L2942.33,436.958C2942.33,444.778 2935.98,451.128 2928.16,451.128L2785.51,451.128C2777.69,451.128 2771.34,444.778 2771.34,436.958L2771.34,392.747C2771.34,384.926 2777.69,378.577 2785.51,378.577L2928.16,378.577C2935.94,378.577 2942.26,384.861 2942.33,392.627"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-147.668,-141.874)">
         <text
           x="71.778px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Per
           <tspan x="91.326px 101.766px " y="133.659px 133.659px ">
             mi
           </tspan>
           ssion to T
           <tspan x="158.418px 163.302px " y="133.659px 133.659px ">
             ra
           </tspan>
           de
         </text>
         <g transform="matrix(12,0,0,12,188.97,145.659)"/>
         <text
           x="67.002px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           (PTT FORM) appr
           <tspan x="165.414px 172.734px " y="145.659px 145.659px ">
             ov
           </tspan>
           al
         </text>
       </g>
     </g>
     <g
       id="P5.snags.clearance"
       transform="matrix(0.99842,0,0,1,2876.31,510.602)"
     >
       <g transform="matrix(0.788687,0,0,1.28591,-120.305,-104.172)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.623,104.352 211.811,104.352L36.501,104.352C26.689,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.689,48.614 36.501,48.614L211.811,48.614C221.623,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.26994,-0,-0,0.777661,-3500.2,-316.065)">
           <path
             d="M2937.43,482.52L2936.99,482.822L2936.53,482.524"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2936.99,482.942L2936.99,526.618C2936.99,534.344 2930.71,540.617 2922.99,540.617L2784.94,540.617C2777.21,540.617 2770.94,534.344 2770.94,526.618L2770.94,482.942C2770.94,475.216 2777.21,468.943 2784.94,468.943L2922.99,468.943C2930.67,468.943 2936.92,475.151 2936.99,482.822"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-150.257,-142.385)">
         <text
           x="94.782px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Close-out &
         </text>
         <g transform="matrix(12,0,0,12,174.21,145.659)"/>
         <text
           x="81.762px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Snags Clearance
         </text>
       </g>
     </g>
     <g id="P5.merchandise" transform="matrix(0.918087,0,0,1,2732.12,725.269)">
       <g transform="matrix(0.854725,0,0,1.09586,32.2195,-217.489)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 222.777,104.352 214.386,104.352L33.926,104.352C25.535,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 25.535,48.614 33.926,48.614L214.386,48.614C222.777,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(226,198,181)",
           }}
         />
         <g transform="matrix(1.27435,-0,-0,0.912529,-3519.38,-463.363)">
           <path
             d="M2942.31,572.561L2941.86,572.863L2941.41,572.565"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2941.86,572.983L2941.86,610.204C2941.86,616.788 2936.52,622.133 2929.93,622.133L2788.32,622.133C2781.74,622.133 2776.39,616.788 2776.39,610.204L2776.39,572.983C2776.39,566.399 2781.74,561.053 2788.32,561.053L2929.93,561.053C2936.48,561.053 2941.8,566.334 2941.86,572.863"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,10.5384,-262.871)">
         <g transform="matrix(12,0,0,12,184.542,133.659)"/>
         <text
           x="71.43px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           T
           <tspan x="76.986px 83.874px " y="133.659px 133.659px ">
             en
           </tspan>
           ant Mer
           <tspan x="135.414px 141.198px " y="133.659px 133.659px ">
             ch
           </tspan>
           andise
         </text>
       </g>
     </g>
     <g id="P5.removal" transform="matrix(0.99842,0,0,1,2883.05,685.373)">
       <g transform="matrix(0.782785,0,0,1.30525,-122.692,-106.858)">
         <path
           d="M229.589,59.5L229.589,93.465C229.589,99.474 221.442,104.352 211.408,104.352L36.904,104.352C26.87,104.352 18.723,99.474 18.723,93.465L18.723,59.5C18.723,53.492 26.87,48.614 36.904,48.614L211.408,48.614C221.442,48.614 229.589,53.492 229.589,59.5Z"
           style={{
             fill: "rgb(255,204,204)",
           }}
         />
         <g transform="matrix(1.27951,-0,-0,0.766134,-3532.16,-443.22)">
           <path
             d="M2940.43,655.756L2939.98,656.058L2939.53,655.76"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
             }}
           />
           <path
             d="M2939.99,656.178L2939.99,700.511C2939.99,708.353 2933.62,714.72 2925.78,714.72L2789.39,714.72C2781.55,714.72 2775.18,708.353 2775.18,700.511L2775.18,656.178C2775.18,648.336 2781.55,641.969 2789.39,641.969L2925.78,641.969C2933.58,641.969 2939.92,648.271 2939.98,656.058"
             style={{
               fill: "none",
               stroke: "rgb(219,219,219)",
               strokeWidth: "0.2px",
               strokeMiterlimit: 2,
             }}
           />
         </g>
       </g>
       <g transform="matrix(1,0,0,1,-153.839,-143.52)">
         <text
           x="53.106px"
           y="133.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Hoar
           <tspan x="80.646px 88.206px " y="133.659px 133.659px ">
             di
           </tspan>
           ng Removal with LL
         </text>
         <g transform="matrix(12,0,0,12,198.882,145.659)"/>
         <text
           x="57.09px"
           y="145.659px"
           style={{
             fontFamily: "'Avenir-Black', 'Avenir', sans-serif",
             fontWeight: 800,
             fontSize: 12,
           }}
         >
           Repr
           <tspan x="83.982px 90.87px " y="145.659px 145.659px ">
             es
           </tspan>
           entative Appr
           <tspan x="175.326px 182.646px " y="145.659px 145.659px ">
             ov
           </tspan>
           al
         </text>
       </g>
     </g>
     <g id="arrows" transform="matrix(0.673716,0,0,2.61301,23.4976,-238.406)">
       <g transform="matrix(0.00980592,-0.094379,0.127046,0.00777284,105.478,250.079)">
         <path
           d="M207.878,237.783L267.893,233.094"
           style={{
             fill: "none",
             stroke: "rgb(133,133,133)",
             strokeWidth: "17.36px",
             strokeLinejoin: "round",
             strokeMiterlimit: 1.5,
             strokeDasharray: "17.36,17.36",
           }}
         />
       </g>
       <g transform="matrix(0.0231956,-0.223251,0.300524,0.0183864,3615.07,283.352)">
         <path
           d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
           style={{
             fill: "none",
             stroke: "rgb(133,133,133)",
             strokeWidth: "7.34px",
             strokeLinejoin: "round",
             strokeMiterlimit: 1.5,
             strokeDasharray: "7.34,7.34",
           }}
         />
       </g>
       <g transform="matrix(1.61021,0.0758802,-0.122537,0.997117,-39.4272,-41.4281)">
         <g transform="matrix(0.9165,-0.0697453,0.0290393,0.381596,12.8759,132.07)">
           <path
             d="M260.686,304.162L267.236,313.932L260.736,323.737"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M202.816,314.099C202.816,314.099 256.629,313.96 267.236,313.932"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.294302,3.22376,-3.86733,-0.245327,1351.47,-383.525)">
         <g transform="matrix(-0.0290393,-0.381596,0.118029,-0.00898195,173.545,345.27)">
           <path
             d="M282.74,742.701L272.95,749.222L263.165,742.692"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M272.99,353.565L272.99,660.504C272.99,660.504 272.955,736.48 272.95,749.222"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(1.36061e-15,-4.31747,3.24478,0.186017,-67.2515,1249.16)">
         <g transform="matrix(0.0197089,0.457444,-0.0886398,3.71687e-17,268.625,9.97721)">
           <path
             d="M482.124,322.545L475.601,312.756L482.129,302.97"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M474.126,779.798L493.944,779.843L493.217,312.76C493.217,312.76 480.417,312.757 475.601,312.756"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(1.36061e-15,-4.31747,3.24478,0.186017,349.044,1249.47)">
         <g transform="matrix(0.0197089,0.457444,-0.0886398,3.71687e-17,263.167,-118.32)">
           <path
             d="M762.588,323.335L756.066,313.546L762.593,303.76"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M754.59,780.589L774.409,780.633L773.682,313.55C773.682,313.55 760.881,313.547 756.066,313.546"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(1.48431,0,0,0.3827,-34.8776,91.238)">
         <path
           d="M229.512,360.095L250.914,359.147"
           style={{
             fill: "none",
           }}
         />
       </g>
       <g transform="matrix(-0.294302,3.22376,-3.86733,-0.245327,1767.39,-381.718)">
         <g transform="matrix(-0.0290393,-0.381596,0.118029,-0.00898195,181.125,452.241)">
           <path
             d="M562.949,742.622L553.158,749.142L543.374,742.611"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M553.07,355.991L553.205,665.227C553.205,665.227 553.165,736.797 553.158,749.142"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,2665.23,1336.71)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,252.62,804.19)">
           <path
             d="M1306.19,299.134L1312.66,308.96L1306.08,318.708"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1250.27,829.759L1284.23,829.853L1285.99,308.802C1285.99,308.802 1306.4,308.923 1312.66,308.96"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,1992.79,1337.17)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,261.654,603.914)">
           <path
             d="M847.741,300.216L854.263,310.006L847.734,319.791"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M751.945,861.856L831.988,862.063L832.957,309.998C832.957,309.998 848.825,310.004 854.263,310.006"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,1529.29,1336.95)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,267.758,465.865)">
           <path
             d="M535.471,299.647L541.993,309.437L535.464,319.222"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M473.894,861.49L519.718,861.494L520.687,309.429C520.687,309.429 536.555,309.435 541.993,309.437"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.294302,3.22376,-3.86733,-0.245327,3155.72,-382.783)">
         <g transform="matrix(-0.0290393,-0.381596,0.118029,-0.00898195,208.615,809.138)">
           <path
             d="M1498.29,739.838L1488.5,746.357L1478.71,739.827"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1488.46,356.474L1488.54,662.442C1488.54,662.442 1488.5,734.012 1488.5,746.357"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.294302,3.22376,-3.86733,-0.245327,2421.34,-380.686)">
         <g transform="matrix(-0.0290393,-0.381596,0.118029,-0.00898195,193.601,620.386)">
           <path
             d="M1003.64,742.686L993.864,749.222L984.069,742.707"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M993.625,357.274L993.778,667.922C993.778,667.922 993.851,737.097 993.864,749.222"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,3081.37,1337.84)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,247.357,928.134)">
           <path
             d="M1578.34,302.131L1584.74,312.002L1578.09,321.705"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1543.64,832.812L1564.6,832.816L1566.35,311.765C1566.35,311.765 1579.79,311.938 1584.74,312.002"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,3494.61,1337.36)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,241.757,1051.21)">
           <path
             d="M1855.92,300.276L1862.44,310.073L1855.9,319.851"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1803.45,860.031L1839.98,859.994L1840.03,310.042C1840.03,310.042 1856.82,310.065 1862.44,310.073"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,4274.56,1337.02)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,231.324,1283.51)">
           <path
             d="M2391.68,300.216L2398.22,309.996L2391.71,319.791"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M2338.88,830.949L2369.93,831.015L2370.13,310.027C2370.13,310.027 2391.76,310.003 2398.22,309.996"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,3880.8,1337.45)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,236.651,1166.23)">
           <path
             d="M2116.11,300.522L2122.62,310.319L2116.08,320.097"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M2072.1,860.034L2100.16,860.087L2100.21,310.288C2100.21,310.288 2117,310.311 2122.62,310.319"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(6.78455e-16,-4.31747,-3.35754,-0.192482,4763.35,1332.89)">
         <g transform="matrix(0.0197089,-0.442081,-0.0886398,-1.79113e-17,223.877,1429.09)">
           <path
             d="M2765.49,289.368L2772.02,299.154L2765.5,308.943"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M2698.95,742.746L2698.89,299.174C2698.89,299.174 2760.61,299.157 2772.02,299.154"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.0613154,0.671642,-0.805725,-0.0511117,2619.96,220.34)">
         <g transform="matrix(-0.139383,-1.83159,0.566516,-0.0431117,58.1907,3290.54)">
           <path
             d="M1660.67,742.952L1650.88,749.471L1641.1,742.941"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1650.87,669.67L1650.89,733.416C1650.89,733.416 1650.88,744.937 1650.88,749.471"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-6.93889e-17,0.763468,-0.920676,-0.0525123,3488.3,208.051)">
         <g transform="matrix(-0.110888,-1.61219,0.501265,-3.7779e-17,110.203,3826.73)">
           <path
             d="M2237.68,780.539L2227.93,787.125L2218.1,780.661"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M2227.6,687.07L2227.75,758.89C2227.75,758.89 2227.89,780.642 2227.93,787.125"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.0281658,0.308526,-0.370118,-0.0234787,4300.82,306.256)">
         <g transform="matrix(-0.30343,-3.98727,1.23327,-0.0938516,193.417,11699.6)">
           <path
             d="M2867.55,744.787L2857.76,751.308L2847.98,744.778"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M2857.76,714.758L2857.77,743.785C2857.77,743.785 2857.76,748.597 2857.76,751.308"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.0821074,0.899396,-1.07895,-0.0684437,3073.28,55.2132)">
         <g transform="matrix(-0.104087,-1.36778,0.423058,-0.0321945,257.785,2861.12)">
           <path
             d="M1919.38,463.819L1909.59,470.339L1899.8,463.809"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1909.59,351.627L1909.6,436.245C1909.6,436.245 1909.59,463.063 1909.59,470.339"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.0462978,0.507141,-0.608384,-0.0385933,2954.94,204.268)">
         <g transform="matrix(-0.184595,-2.4257,0.750277,-0.0570958,150.235,4902.93)">
           <path
             d="M1920.08,606.33L1910.29,612.85L1900.51,606.321"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1910.29,546.698L1910.3,594.412C1910.3,594.412 1910.3,607.891 1910.29,612.85"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(-0.0442383,0.484582,-0.581321,-0.0368765,2951.19,266.196)">
         <g transform="matrix(-0.193189,-2.53863,0.785205,-0.0597538,29.6786,5134.44)">
           <path
             d="M1922.18,753.947L1912.39,760.467L1902.61,753.938"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M1912.39,697.338L1912.4,742.929C1912.4,742.929 1912.39,755.666 1912.39,760.467"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
       <g transform="matrix(2.46215e-16,-0.445672,0.537442,0.0306539,2853.94,466.281)">
         <g transform="matrix(0.18996,2.7618,-0.858703,3.93393e-16,471.814,-5375.13)">
           <path
             d="M2021.39,705.947L2031.03,699.198L2040.96,705.495"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
             }}
           />
           <path
             d="M2032.39,757.08L2031.39,715.173C2031.39,715.173 2031.13,703.717 2031.03,699.198"
             style={{
               fill: "none",
               stroke: "rgb(133,133,133)",
               strokeWidth: 3,
               strokeLinejoin: "round",
               strokeMiterlimit: 1.5,
               strokeDasharray: "3,3",
             }}
           />
         </g>
       </g>
     </g>
     <g transform="matrix(1.92883e-16,-1.35413,0.421028,0.0931386,1900.39,679.811)">
       <g transform="matrix(0.163365,2.37514,-0.738483,3.38317e-16,191.57,-4513.71)">
         <path
           d="M1989.34,359.76L1998.97,353.011L2008.91,359.308"
           style={{
             fill: "none",
             stroke: "rgb(133,133,133)",
             strokeWidth: 3,
           }}
         />
         <path
           d="M2000.56,420.61L1999.41,371.881C1999.41,371.881 1999.09,358.044 1998.97,353.011"
           style={{
             fill: "none",
             stroke: "rgb(133,133,133)",
             strokeWidth: 3,
             strokeLinejoin: "round",
             strokeMiterlimit: 1.5,
             strokeDasharray: "3,3",
           }}
         />
       </g>
     </g>
     <g transform="matrix(0.024366,-0.909571,0.315687,0.0749102,2428.63,739.345)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "4.71px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "4.71,4.71",
         }}
       />
     </g>
     <g transform="matrix(0.0102704,-0.383388,0.133063,0.0315749,2477.61,736.548)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "11.17px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "11.17,11.17",
         }}
       />
     </g>
     <g transform="matrix(0.0197006,-0.735415,0.255242,0.0605671,2447.14,891.787)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "5.82px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "5.82,5.82",
         }}
       />
     </g>
     <g transform="matrix(0.0134469,-0.501965,0.174218,0.0413407,2812.89,477.207)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "8.53px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "8.53,8.53",
         }}
       />
     </g>
     <g transform="matrix(0.0102398,-0.382245,0.132667,0.0314808,2823.43,717.129)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "11.2px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "11.2,11.2",
         }}
       />
     </g>
     <g transform="matrix(0.00911699,-0.340333,0.11812,0.028029,2827.13,535.922)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "12.58px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "12.58,12.58",
         }}
       />
     </g>
     <g transform="matrix(0.0105635,-0.394329,0.136861,0.032476,2823.74,638.734)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "10.86px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "10.86,10.86",
         }}
       />
     </g>
     <g transform="matrix(0.029531,-1.10238,0.382605,0.0907892,1551.79,631.918)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "3.88px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "3.88,3.88",
         }}
       />
     </g>
     <g transform="matrix(0.0243664,-0.909587,0.315693,0.0749115,1568.62,745.35)">
       <path
         d="M216.327,237.029L252.88,234.267L253.253,234.238L267.951,233.089"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "4.71px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "4.71,4.71",
         }}
       />
     </g>
     <g transform="matrix(2.23838e-16,-1.57144,0.488596,0.108086,1646.6,1051.68)">
       <g transform="matrix(0.140773,2.04668,-0.636357,2.91531e-16,437.448,-3370.06)">
         <path
           d="M1751.35,678.895L1760.99,672.146L1770.92,678.443"
           style={{
             fill: "none",
             stroke: "rgb(133,133,133)",
             strokeWidth: 3,
           }}
         />
         <path
           d="M1762.84,750.882L1761.5,694.333C1761.5,694.333 1761.12,677.724 1760.99,672.146"
           style={{
             fill: "none",
             stroke: "rgb(133,133,133)",
             strokeWidth: 3,
             strokeLinejoin: "round",
             strokeMiterlimit: 1.5,
             strokeDasharray: "3,3",
           }}
         />
       </g>
     </g>
     <g transform="matrix(0.543102,0.00476731,-0.0413146,0.18921,887.468,557.468)">
       <path
         d="M216.327,237.029L268.48,236.042"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "7.89px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "7.89,7.89",
         }}
       />
     </g>
     <g transform="matrix(0.467259,0.00410156,-0.0355451,0.162787,902.454,387.828)">
       <path
         d="M216.327,237.029L268.48,236.042"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "9.17px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "9.17,9.17",
         }}
       />
     </g>
     <g transform="matrix(0.295641,0.00259511,-0.0224898,0.102997,496.015,467.483)">
       <path
         d="M216.327,237.029L268.48,236.042"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "14.49px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "14.49,14.49",
         }}
       />
     </g>
     <g transform="matrix(0.300807,0.00264046,-0.0228828,0.104797,494.977,588.288)">
       <path
         d="M216.327,237.029L268.48,236.042"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "14.24px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "14.24,14.24",
         }}
       />
     </g>
     <g transform="matrix(0.319571,0.00280517,-0.0243102,0.111335,211.152,540.335)">
       <path
         d="M216.327,237.029L268.48,236.042"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "13.4px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "13.4,13.4",
         }}
       />
     </g>
     <g transform="matrix(0.00788914,-0.294498,0.102212,0.0242541,89.7736,529.683)">
       <path
         d="M207.878,237.783L267.893,233.094"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "14.54px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "14.54,14.54",
         }}
       />
     </g>
     <g transform="matrix(0.0072472,-0.270534,0.093895,0.0222806,91.8562,629.405)">
       <path
         d="M207.878,237.783L267.893,233.094"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "15.83px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "15.83,15.83",
         }}
       />
     </g>
     <g transform="matrix(0.00678378,-0.253235,0.087891,0.0208559,93.3546,729.066)">
       <path
         d="M207.878,237.783L267.893,233.094"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "16.91px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "16.91,16.91",
         }}
       />
     </g>
     <g transform="matrix(0.00587748,-0.219403,0.0761489,0.0180696,96.2873,844.712)">
       <path
         d="M207.878,237.783L267.893,233.094"
         style={{
           fill: "none",
           stroke: "rgb(133,133,133)",
           strokeWidth: "19.52px",
           strokeLinejoin: "round",
           strokeMiterlimit: 1.5,
           strokeDasharray: "19.52,19.52",
         }}
       />
     </g>
   </Box>
   </UncontrolledReactSVGPanZoom>) : null }</>
 )
}

export default RddFlow;
