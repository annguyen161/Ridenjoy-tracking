import * as React from 'react'
import Svg, { Circle, Path, SvgProps } from 'react-native-svg'
export const PointA = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Circle cx={12} cy={12} r={12} fill="#FF0000" />
    <Path
      d="M9.41477 16H8.30682L11.5114 7.27273H12.6023L15.8068 16H14.6989L12.0909 8.65341H12.0227L9.41477 16ZM9.82386 12.5909H14.2898V13.5284H9.82386V12.5909Z"
      fill="white"
    />
  </Svg>
)
