import * as React from 'react'
import Svg, { SvgProps, G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const JPointIcon = (props: SvgProps) => (
  <Svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_30_2)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 8.95023C0.0132368 6.56765 0.970584 4.28714 2.66235 2.60941C4.35412 0.93168 6.64229 -0.00658363 9.0249 3.47777e-05C11.4075 0.00665318 13.6901 0.957463 15.3726 2.64457C17.055 4.33167 17.9998 6.61742 17.9998 9.00003C17.9998 11.3827 17.055 13.6674 15.3726 15.3545C13.6901 17.0416 11.4075 17.9934 9.0249 18C6.64229 18.0067 4.35412 17.0684 2.66235 15.3907C0.970584 13.7129 0.0132368 11.4324 0 9.04984V8.95023Z"
        fill="white"
      />
      <Path
        d="M0.5 8.95316C0.512443 6.70292 1.41664 4.54944 3.0144 2.96488C4.61217 1.38031 6.77318 0.493811 9.02344 0.500033C11.2737 0.506254 13.4296 1.4047 15.0186 2.99808C16.6075 4.59146 17.4998 6.74976 17.4998 9.00003C17.4998 11.2503 16.6075 13.4086 15.0186 15.002C13.4296 16.5954 11.2737 17.4938 9.02344 17.5C6.77318 17.5063 4.61217 16.6198 3.0144 15.0352C1.41664 13.4506 0.512443 11.2971 0.5 9.04691V8.95316Z"
        stroke="#4AB262"
        strokeWidth={0.94444}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.87988 4.81836H10.1221V12.4062C10.1221 12.4062 7.8239 14.3772 7.8789 12.4062"
        stroke="#4AB262"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_30_2">
        <Rect width={18} height={18} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
