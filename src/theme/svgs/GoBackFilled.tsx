import * as React from 'react'
import Svg, { SvgProps, G, Path } from 'react-native-svg'
export const GoBackFilled = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={46}
    height={46}
    viewBox="12 54 50 50"
    {...props}
  >
    <G data-name="Group 1323">
      <Path
        fill={props?.fill || '#fff'}
        fillRule="evenodd"
        d="M32 54h10a20 20 0 0 1 20 20v10a20 20 0 0 1-20 20H32a20 20 0 0 1-20-20V74a20 20 0 0 1 20-20z"
        data-name="Rectangle 531"
      />
      <Path
        fill="transparent"
        stroke={props?.stroke || '#000'}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M40.701 70.393 32.095 79l8.606 8.605"
        data-name="Path 3308"
      />
    </G>
  </Svg>
)
