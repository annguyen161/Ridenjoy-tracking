import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
export const MenuSearchIcon = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M4 6H20M4 12H20M4 18H11"
      stroke="#277DFF"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
