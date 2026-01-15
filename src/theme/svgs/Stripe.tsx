import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath, Rect, SvgProps } from 'react-native-svg'
export const StripeIcon = (props: SvgProps) => (
  <Svg
    width={32}
    height={32}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_0_8)">
      <Path
        d="M18.6131 0H5.38691C2.4118 0 0 2.4118 0 5.38691V18.6131C0 21.5882 2.4118 24 5.38691 24H18.6131C21.5882 24 24 21.5882 24 18.6131V5.38691C24 2.4118 21.5882 0 18.6131 0Z"
        fill="#6772E5"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.0565 9.3107C11.0565 8.7371 11.5303 8.47939 12.2951 8.47939C13.5625 8.5068 14.8062 8.82839 15.928 9.41877V6.0187C14.7738 5.56609 13.5431 5.34029 12.3034 5.35365C9.34396 5.35365 7.36543 6.8999 7.36543 9.51022C7.36543 13.5504 12.9186 12.8937 12.9186 14.6394C12.9186 15.3128 12.3284 15.5289 11.522 15.5289C10.1014 15.4506 8.71843 15.0437 7.48181 14.3401V17.8233C8.74188 18.3678 10.0994 18.6507 11.4721 18.6547C14.5064 18.6547 16.6013 17.1583 16.6013 14.4981C16.6263 10.167 11.0565 10.9484 11.0565 9.3107Z"
        fill="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_0_8">
        <Rect width={24} height={24} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
