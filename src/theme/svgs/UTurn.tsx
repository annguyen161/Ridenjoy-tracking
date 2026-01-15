import * as React from 'react'
import Svg, { SvgProps, G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const UTurn = (props: SvgProps) => (
  <Svg
    width={28}
    height={27}
    viewBox="0 0 28 27"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_51_2)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.07 0.5C24.9982 0.5 25.8885 0.868739 26.5449 1.52512C27.2012 2.18149 27.57 3.07174 27.57 4V23C27.57 23.9283 27.2012 24.8185 26.5449 25.4749C25.8885 26.1312 24.9982 26.5 24.07 26.5C23.1417 26.5 22.2515 26.1312 21.5951 25.4749C20.9387 24.8185 20.57 23.9283 20.57 23V7.5H10.57V10H12.138C13.671 10 14.634 11.652 13.878 12.985L8.81098 21.929C8.04498 23.281 6.09598 23.281 5.33098 21.929L0.262987 12.985C-0.492013 11.652 0.470977 9.99899 2.00298 9.99899H3.56998V3.99899C3.56998 3.07074 3.93873 2.1805 4.59511 1.52412C5.25149 0.867747 6.14172 0.498993 7.06998 0.498993H24.07V0.5Z"
        fill="#33A853"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_51_2">
        <Rect
          width={27.571}
          height={26}
          fill="white"
          transform="translate(0 0.5)"
        />
      </ClipPath>
    </Defs>
  </Svg>
)
