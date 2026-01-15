import * as React from 'react'
import Svg, { Path, Circle } from 'react-native-svg'

export const UserLocationIcon = React.memo((props) => (
  <Svg
    width={170}
    height={170}
    viewBox="0 0 170 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Circle
      cx={85}
      cy={85}
      r={80}
      fill="#A7C8FF"
      opacity={0.5}
      stroke="#277DFF"
    />
    <Circle cx={85} cy={85} r={12} fill="white" />
    <Path
      d="M93 85C93 89.4183 89.4183 93 85 93C80.5817 93 77 89.4183 77 85C77 80.5817 80.5817 77 85 77C89.4183 77 93 80.5817 93 85Z"
      fill="#277DFF"
    />
    <Path
      d="M78.0403 75.5L85 67.8L91.9597 75.5H78.0403Z"
      fill="#277DFF"
      stroke="white"
    />
  </Svg>
))
