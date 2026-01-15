import * as React from 'react'
import Svg, { SvgProps, Path, Rect } from 'react-native-svg'
import { scaleH } from '../../ultis/Dimensions'
export const RecordIcon = React.memo((props: SvgProps) => (
  <Svg
    width={68 * scaleH}
    height={68 * scaleH}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 29.9466C0.0141997 21.9948 3.18489 14.374 8.81522 8.75873C14.4456 3.14346 22.0748 -0.0070879 30.0267 1.19739e-05C37.9785 0.00711184 45.6024 3.17108 51.2227 8.7964C56.843 14.4217 60 22.0482 60 30C60 37.9519 56.843 45.5793 51.2227 51.2047C45.6024 56.83 37.9785 59.9929 30.0267 60C22.0748 60.0071 14.4456 56.8576 8.81522 51.2423C3.18489 45.627 0.0141997 38.0062 0 30.0544V29.9466Z"
      fill={props?.fill || '#EC1D25'}
    />
    <Rect x={22.5} y={22.5} width={15} height={15} fill="white" />
  </Svg>
))
