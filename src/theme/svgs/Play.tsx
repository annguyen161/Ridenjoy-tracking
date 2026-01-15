import * as React from 'react'
import Svg, { SvgProps, Circle, Path } from 'react-native-svg'
export const PlayIcon = (props: SvgProps) => (
  <Svg
    width={60}
    height={60}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Circle cx={30} cy={30} r={30} fill="#4BB363" />
    <Path
      d="M23.4493 42.5887L23.2995 18.3703L43.1304 28.4746L23.4493 42.5887Z"
      fill="white"
    />
  </Svg>
)
