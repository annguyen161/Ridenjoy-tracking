import * as React from 'react'
import Svg, { SvgProps, G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const TurnRight = (props: SvgProps) => (
  <Svg
    width={30}
    height={28}
    viewBox="0 0 30 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_51_4)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.944 2.50299V3.56999H25.944C26.8723 3.56999 27.7625 3.93875 28.4189 4.59512C29.0753 5.2515 29.444 6.14173 29.444 7.06999V24.07C29.444 24.9982 29.0753 25.8885 28.4189 26.5449C27.7625 27.2013 26.8723 27.57 25.944 27.57C25.0158 27.57 24.1255 27.2013 23.4691 26.5449C22.8127 25.8885 22.444 24.9982 22.444 24.07V10.57H12.944V12.639C12.944 14.171 11.29 15.134 9.958 14.379L1.014 9.31099C-0.338 8.54499 -0.338 6.59599 1.014 5.83099L9.958 0.761993C10.276 0.581993 10.612 0.5 10.94 0.5C11.986 0.5 12.944 1.33599 12.944 2.50299Z"
        fill="#33A853"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_51_4">
        <Rect
          width={29.443}
          height={27.071}
          fill="white"
          transform="translate(0 0.5)"
        />
      </ClipPath>
    </Defs>
  </Svg>
)
