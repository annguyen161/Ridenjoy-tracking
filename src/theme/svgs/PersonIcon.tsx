import * as React from 'react'
import Svg, { G, Path } from 'react-native-svg'
export const PersonIcon = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={25}
    height={25}
    viewBox="6 5.95 32 32"
    {...props}
  >
    <G data-name="Group 1320">
      <Path
        d="M6 21.9a16 16 0 1 1 0 .1z"
        fill="#171717"
        fillRule="evenodd"
        data-name="BG"
      />
      <G data-name="Icon/Profile">
        <Path
          d="M30.333 30.333H13.666v-2.222c0-2.45 3.738-4.445 8.333-4.445 4.595 0 8.333 1.994 8.333 4.445v2.222ZM22 22a4.171 4.171 0 0 1-4.166-4.166A4.171 4.171 0 0 1 22 13.667a4.172 4.172 0 0 1 4.167 4.167A4.171 4.171 0 0 1 22 22Z"
          fill="#fff"
          fillRule="evenodd"
          data-name="Shape"
        />
      </G>
    </G>
  </Svg>
)
