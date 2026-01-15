import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const TriangleDown = (props: any) => (
  <Svg
    width={12}
    height={11}
    viewBox="0 0 12 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_40_14)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6 11L0 0L12 0L6 11Z"
        fill="#212121"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_40_14">
        <Rect
          width={12}
          height={11}
          fill="white"
          transform="matrix(-1 0 0 -1 12 11)"
        />
      </ClipPath>
    </Defs>
  </Svg>
)
