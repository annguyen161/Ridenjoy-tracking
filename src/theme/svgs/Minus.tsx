import * as React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'
import { scaleH } from '../../ultis/Dimensions'
export const MinusIcon = (props: SvgProps) => (
  <Svg
    width={25 * scaleH}
    height={25 * scaleH}
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M5.16614 12.9319H19.1661"
      stroke={props?.stroke || 'black'}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
