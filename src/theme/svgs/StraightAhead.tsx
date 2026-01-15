import * as React from 'react'
import Svg, { SvgProps, G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const StraightAhead = (props: SvgProps) => (
  <Svg
    width={15}
    height={29}
    viewBox="0 0 15 29"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_51_6)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.81101 1.514L13.879 10.457C14.634 11.791 13.671 13.443 12.139 13.443H10.57V25.394C10.57 26.3223 10.2013 27.2125 9.54488 27.8689C8.8885 28.5252 7.99827 28.894 7.07001 28.894C6.14175 28.894 5.25152 28.5252 4.59514 27.8689C3.93877 27.2125 3.57001 26.3223 3.57001 25.394V13.444H2.00202C0.471018 13.444 -0.491987 11.791 0.262013 10.457L5.33101 1.514C5.50382 1.20479 5.75643 0.947611 6.06247 0.76926C6.36852 0.59091 6.7168 0.497925 7.07102 0.500004C7.42523 0.497925 7.77352 0.59091 8.07956 0.76926C8.38561 0.947611 8.6382 1.20479 8.81101 1.514Z"
        fill="#33A853"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_51_6">
        <Rect
          width={14.141}
          height={28.395}
          fill="white"
          transform="translate(0 0.5)"
        />
      </ClipPath>
    </Defs>
  </Svg>
)
