import * as React from 'react'
import Svg, { SvgProps, G, Path } from 'react-native-svg'
export const ClearCircleIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 20}
    height={props.height || 20}
    viewBox="7141 -11425.05 20 20"
    {...props}
  >
    <G data-name="CompositeLayer">
      <Path
        d="M7141-11415.1a10 10 0 1 1 0 .1z"
        fill={props?.fill || '#d5d5d5'}
        fillRule="evenodd"
        data-name="Ellipse 227"
      />
      <Path
        d="m7148.879-11418.536 5.657 5.657a1 1 0 0 1 0 1.415 1 1 0 0 1-1.415 0l-5.657-5.657a1 1 0 0 1 0-1.415 1 1 0 0 1 1.415 0z"
        fill={props?.stroke || '#fff'}
        fillRule="evenodd"
        data-name="Rectangle 600"
      />
      <Path
        d="m7154.536-11417.121-5.657 5.657a1 1 0 0 1-1.415 0 1 1 0 0 1 0-1.415l5.657-5.657a1 1 0 0 1 1.415 0 1 1 0 0 1 0 1.415z"
        fill={props?.stroke || '#fff'}
        fillRule="evenodd"
        data-name="Rectangle 601"
      />
    </G>
  </Svg>
)
