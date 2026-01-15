import * as React from 'react'
import Svg, { SvgProps, Circle, Path } from 'react-native-svg'
export const PointH = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Circle cx={12} cy={12} r={12} fill="#FF0000" />
    <Path
      fill="#fff"
      d="M9.057 16V7.273h1.057v3.886h4.653V7.273h1.057V16h-1.057v-3.903h-4.653V16H9.057Z"
    />
  </Svg>
)
