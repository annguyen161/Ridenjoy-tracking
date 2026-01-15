import * as React from 'react'
import Svg, { SvgProps, Circle, Path } from 'react-native-svg'
export const PointI = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Circle cx={12} cy={12} r={12} fill="#FF0000" />
    <Path fill="#fff" d="M13.114 7.273V16h-1.057V7.273h1.057Z" />
  </Svg>
)
