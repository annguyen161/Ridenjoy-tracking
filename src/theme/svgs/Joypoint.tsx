import * as React from 'react'
import Svg, { SvgProps, G, Path, Defs, ClipPath, Rect } from 'react-native-svg'
export const JoypointIcon = (props: SvgProps & { fillBackground?: string }) => (
  <>
    <Svg
      width={32}
      height={32}
      viewBox="0 0 46 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_107_14)">
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 22.95C0.0132514 16.8544 2.44573 11.0133 6.76303 6.71004C11.0803 2.4068 16.9293 -0.0066121 23.0249 1.36066e-05C29.1206 0.00663931 34.9643 2.43276 39.2722 6.74538C43.5802 11.058 45.9999 16.9044 45.9999 23C45.9999 29.0957 43.5802 34.942 39.2722 39.2546C34.9643 43.5672 29.1206 45.9934 23.0249 46C16.9293 46.0066 11.0803 43.5932 6.76303 39.29C2.44573 34.9867 0.0132514 29.1456 0 23.05V22.95Z"
          fill={props?.fillBackground || '#000'}
          fillOpacity={props?.fillOpacity || 0.5}
        />
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M7 23.075C7.01325 18.8027 8.7214 14.7103 11.7494 11.6964C14.7774 8.68247 18.8776 6.99337 23.1499 6.99999C27.4222 7.00661 31.5172 8.70841 34.5359 11.7317C37.5545 14.755 39.2499 18.8527 39.2499 23.125C39.2499 27.3973 37.5545 31.4949 34.5359 34.5182C31.5172 37.5415 27.4222 39.2433 23.1499 39.25C18.8776 39.2566 14.7774 37.5675 11.7494 34.5535C8.7214 31.5396 7.01325 27.4472 7 23.175V23.075Z"
          fill={props?.fill || '#A700FF'}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_107_14">
          <Rect width={46} height={46} fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
    {props.children}
  </>
)
