import * as React from 'react'
import Svg, { SvgProps, G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const TripIcon = (props: SvgProps) => (
  <Svg
    width={33}
    height={28}
    viewBox="0 0 33 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_29_20)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.268 13.812L15.787 27.828L32.558 0L0 8.54999L13.268 13.812Z"
        fill="#07BC00"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_29_20">
        <Rect width={32.558} height={27.828} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
