import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
export const DeleteIcon = (props: SvgProps) => (
  <Svg
    width={17}
    height={17}
    viewBox="0 0 17 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 0H16.6667V16.6667H0V0Z"
      fill="white"
      fillOpacity={0.01}
    />
    <Path
      d="M13.1236 14.8868H3.54305V3.89584H13.1236V14.8868Z"
      fill="white"
      stroke="white"
    />
    <Path
      d="M3.04305 3.39584V15.3868H13.6236V3.39584H3.04305Z"
      stroke="white"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.92291 6.92291V11.5076"
      stroke="white"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9.74375 6.92291V11.5076"
      stroke="white"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9.7197 1.77985L10.3189 2.89584H6.35602L6.96766 1.77985H9.7197Z"
      fill="white"
      stroke="white"
    />
    <Path
      d="M5.51181 3.39584L6.67152 1.27985H10.0188L11.1549 3.39584H5.51181Z"
      stroke="white"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M1.27985 3.39584H15.3868"
      stroke="white"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
