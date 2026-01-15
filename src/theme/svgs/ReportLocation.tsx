import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const ReportLocation = (props: any) => (
  <Svg
    width={35}
    height={33}
    viewBox="0 0 43 41"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_42_9)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.5 0L43 41H0L21.5 0Z"
        fill="#F79C40"
      />
      <Path
        d="M21.5 1L42.0001 40H1L21.5 1Z"
        stroke="#F79C40"
        strokeWidth={1.90471}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21 18H24V26H21V18Z"
        fill="white"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21 29H24V32H21V29Z"
        fill="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_42_9">
        <Rect width={43} height={41} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
