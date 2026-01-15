import * as React from 'react'
import Svg, { G, Path, Defs, ClipPath, Rect, SvgProps } from 'react-native-svg'
import { scaleH } from '../../ultis/Dimensions'
export const DirectionIcon = (props: SvgProps) => (
  <Svg
    width={60 * scaleH}
    height={60 * scaleH}
    viewBox="0 0 50 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G clipPath="url(#clip0_204_2)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 24.95C0.0132522 18.324 2.65645 11.9742 7.34882 7.29585C12.0412 2.61754 18.3989 -0.00661357 25.0249 1.25179e-05C31.651 0.0066386 38.0035 2.6435 42.6865 7.33119C47.3695 12.0189 49.9999 18.3739 49.9999 25C49.9999 31.6261 47.3695 37.9811 42.6865 42.6688C38.0035 47.3565 31.651 49.9934 25.0249 50C18.3989 50.0066 12.0412 47.3825 7.34882 42.7042C2.65645 38.0259 0.0132522 31.6761 0 25.05V24.95Z"
        fill="white"
        fillOpacity={0.7}
      />
      <Path
        d="M24.09 15.05H25.91C27.1037 15.05 28.2857 15.2851 29.3886 15.7419C30.4914 16.1988 31.4935 16.8683 32.3376 17.7124C33.1817 18.5565 33.8512 19.5585 34.3081 20.6614C34.7649 21.7642 35 22.9463 35 24.14V25.96C35 28.3708 34.0423 30.6829 32.3376 32.3876C30.6329 34.0923 28.3208 35.05 25.91 35.05H24.09C21.6792 35.05 19.3671 34.0923 17.6624 32.3876C15.9577 30.6829 15 28.3708 15 25.96V24.14C15 22.9463 15.2351 21.7642 15.6919 20.6614C16.1488 19.5585 16.8183 18.5565 17.6624 17.7124C18.5065 16.8683 19.5086 16.1988 20.6114 15.7419C21.7143 15.2851 22.8963 15.05 24.09 15.05Z"
        stroke="#1686D8"
        strokeWidth={1.81818}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M25 22.05C25.7956 22.05 26.5587 22.366 27.1213 22.9286C27.6839 23.4913 28 24.2543 28 25.05C28 25.8456 27.6839 26.6087 27.1213 27.1713C26.5587 27.7339 25.7956 28.05 25 28.05C24.2044 28.05 23.4413 27.7339 22.8787 27.1713C22.3161 26.6087 22 25.8456 22 25.05C22 24.2543 22.3161 23.4913 22.8787 22.9286C23.4413 22.366 24.2044 22.05 25 22.05Z"
        fill="#1686D8"
      />
      <Path
        d="M25 15.122V9.54999"
        stroke="#1686D8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M25 40.122V34.55"
        stroke="#1686D8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M35.213 25.049H40.785"
        stroke="#1686D8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.21497 25.049H14.787"
        stroke="#1686D8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_204_2">
        <Rect width={50} height={50} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
