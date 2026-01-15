import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
export const ShowPass = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 18 12"
    width={18}
    height={12}
    {...props}
  >
    <Path
      fill={props?.fill || '#171717'}
      fillRule="evenodd"
      d="M9 12.272a9.599 9.599 0 0 1-5.503-1.72A9.685 9.685 0 0 1 0 6.135 9.684 9.684 0 0 1 3.497 1.72 9.599 9.599 0 0 1 9 0c1.98 0 3.882.595 5.503 1.721A9.685 9.685 0 0 1 18 6.136a9.684 9.684 0 0 1-3.497 4.415A9.599 9.599 0 0 1 9 12.272ZM9 2.046a4.095 4.095 0 0 0-4.09 4.09A4.096 4.096 0 0 0 9 10.228a4.096 4.096 0 0 0 4.09-4.092A4.095 4.095 0 0 0 9 2.046ZM9 8.59a2.457 2.457 0 0 1-2.454-2.454A2.457 2.457 0 0 1 9 3.682a2.457 2.457 0 0 1 2.454 2.454A2.457 2.457 0 0 1 9 8.59Z"
      data-name="Shape"
    />
  </Svg>
)
