import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
export const SendLocationIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      stroke={props?.stroke || '#000'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M17 7H7m0 0v10M7 7l10 10"
    />
  </Svg>
)
