import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
import { scaleH } from '../../ultis/Dimensions'
export const CommentIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24 * scaleH}
    height={24 * scaleH}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      stroke={props?.stroke || '#000'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 19a9 9 0 1 0-8-4.873L1 19l4.873-1c1.236.639 2.64 1 4.127 1Z"
    />
    <Path
      stroke={props?.stroke || '#000'}
      strokeLinejoin="round"
      strokeWidth={3}
      d="M5.5 10h.01v.01H5.5V10Zm4.5 0h.01v.01H10V10Zm4.5 0h.01v.01h-.01V10Z"
    />
  </Svg>
)
