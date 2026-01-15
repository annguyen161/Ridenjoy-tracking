import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
export const PlusIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={46}
    height={46}
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <Path
      fill={props?.fill || '#000'}
      d="M23.75 16.247h-7.5v7.5h-2.5v-7.5h-7.5v-2.5h7.5v-7.5h2.5v7.5h7.5v2.5Z"
    />
  </Svg>
)
