import * as React from 'react'
import Svg, { SvgProps, Circle, Path } from 'react-native-svg'
export const PointF = (props: SvgProps) => (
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
      d="M9.057 16V7.273h5.267v.937h-4.21v2.95h3.937v.937h-3.937v2.966h4.278V16H9.057Z"
    />
  </Svg>
)
