import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const ProfileContactUs = (props) => (
  <Svg
    width={19}
    height={19}
    viewBox="0 0 19 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_12_7)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0H19V19H0V0Z"
        fill="white"
        fillOpacity={0.01}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.25 12.033C15.999 12.033 17.417 10.899 17.417 9.50098C17.417 8.10298 15.999 6.96899 14.25 6.96899"
        fill="#4E4E4E"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.75002 6.96802C3.00102 6.96802 1.58301 8.10102 1.58301 9.49902C1.58301 10.898 3.00102 12.031 4.75002 12.031"
        fill="#4E4E4E"
      />
      <Path
        d="M4.75 12.033V6.96899C4.75 4.87199 6.877 3.172 9.5 3.172C12.123 3.172 14.25 4.87199 14.25 6.96899V12.033C14.25 14.13 12.123 15.83 9.5 15.83"
        stroke="#4E4E4E"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_12_7">
        <Rect width={19} height={19} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
