import * as React from 'react'
import Svg, { Path, G } from 'react-native-svg'
export const AED = (props: any) => (
  <Svg
    width={16}
    height={16}
    enableBackground="new 0 0 500 500"
    viewBox="0 0 500 500"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G id="Layer_2" />
    <G id="Layer_1" />
    <G id="Layer_3">
      <G
        style={{
          fill: 'none',
          stroke: '#333',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          strokeMiterlimit: 10,
          strokeWidth: 15,
        }}
      >
        <Path d="m249.836 443.402c267.12-137.97 253.342-309.817 164.549-367.519-79.244-51.498-164.549 12.617-164.549 50.617h.171c0-38-85.305-102.115-164.549-50.617-88.792 57.702-102.57 229.522 164.55 367.492z" />
        <Path d="m299.797 165.214-100.196 95.286h51.05l-49.738 90.833 107.612-110.833h-49.16z" />
      </G>
    </G>
  </Svg>
)
