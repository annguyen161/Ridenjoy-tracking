import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
export const Hazard = (props: any) => (
  <Svg
    width={71}
    height={71}
    viewBox="0 0 71 71"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 35.45C0.0132547 26.0392 3.76269 17.0187 10.4242 10.3712C17.0857 3.72378 26.1141 -0.00661855 35.525 8.81546e-06C44.9358 0.00663618 53.9589 3.74974 60.6111 10.4066C67.2632 17.0634 71 26.0892 71 35.5C71 44.9109 67.2632 53.9366 60.6111 60.5935C53.9589 67.2503 44.9358 70.9934 35.525 71C26.1141 71.0066 17.0857 67.2762 10.4242 60.6288C3.76269 53.9813 0.0132547 44.9608 0 35.55V35.45Z"
      fill={props.bgColor || '#FF005E'}
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M36 20.05L52 46.05H20L36 20.05Z"
      fill="white"
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M35 30.05H37V37.05H35V30.05Z"
      fill="#FF0000"
    />
    <Path
      d="M35.5 30.55H36.5V36.55H35.5V30.55Z"
      stroke="#FF0000"
      strokeWidth={0.654653}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M35 38.05H37V41.05H35V38.05Z"
      fill="#FF0000"
    />
    <Path
      d="M35.5 38.55H36.5V40.55H35.5V38.55Z"
      stroke="#FF0000"
      strokeWidth={0.577352}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
