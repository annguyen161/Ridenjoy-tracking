import * as React from 'react'
import Svg, { SvgProps, G, Path } from 'react-native-svg'
export const PauseIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={70}
    height={71}
    viewBox="172 340.95 70 71"
    {...props}
  >
    <G data-name="Pause">
      <Path
        d="M172 376.4a35 35.5 0 1 1 0 .1z"
        fill="#f79c40"
        fillRule="evenodd"
        data-name="Oval"
      />
      <G data-name="Icon/Terrain Copy">
        <Path
          d="M198 367h6v20h-6v-20Z"
          fill="#fff"
          fillRule="evenodd"
          data-name="Path"
        />
      </G>
      <G data-name="Icon/Terrain Copy">
        <Path
          d="M210 367h6v20h-6v-20Z"
          fill="#fff"
          fillRule="evenodd"
          data-name="Path"
        />
      </G>
    </G>
  </Svg>
)
