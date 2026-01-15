import * as React from 'react'
import Svg, {
  G,
  Path,
  Defs,
  LinearGradient,
  Stop,
  SvgProps,
} from 'react-native-svg'
export const CameraRideIcon = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={56}
    height={56}
    viewBox="337 620.95 60 60"
    {...props}
  >
    <G data-name="Group 1422">
      <G data-name="Group 1417">
        <G data-name="Ellipse 275">
          <Path
            d="M0 29.9a30 30 0 1 1 0 .1z"
            fillRule="evenodd"
            fill="url(#a)"
            transform="translate(337 621)"
          />
          <Path
            d="M339 650.903a28 28 0 1 1 0 .094z"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth={3.73332}
            stroke="#fff"
            fill="transparent"
          />
        </G>
        <G data-name="Group 1416">
          <G data-name="Icon/Location (With Label) Copy 2">
            <Path
              d="M366.836 633.955c-9.16 0-16.567 7.337-16.567 16.408 0 12.305 16.567 22.74 16.567 22.74s16.567-10.435 16.567-22.74c0-9.071-7.408-16.408-16.567-16.408Z"
              fill="#ffd800"
              fillRule="evenodd"
              data-name="Shape"
            />
          </G>
        </G>
      </G>
      <G data-name="Group 1210">
        <Path
          d="M362 659a4 4 0 0 1-4-4v-10a2 2 0 0 1 2-2h3.666a2 2 0 0 1 2.001 2v.566H372a4 4 0 0 1 4 4V655a4 4 0 0 1-4 4h-10Z"
          fill="#fff"
          fillRule="evenodd"
          data-name="Union 4"
        />
        <Path
          d="M360.5 644h2a.5.5 0 0 1 .5.5.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5.5.5 0 0 1 .5-.5z"
          fill="#fecd02"
          fillRule="evenodd"
          data-name="Rectangle 527"
        />
        <G data-name="Ellipse 205">
          <Path d="M364 651.9a3 3 0 1 1 0 .1z" fill="#fff" fillRule="evenodd" />
          <Path
            d="M364.5 651.908a2.5 2.5 0 1 1 0 .084z"
            strokeLinejoin="round"
            strokeLinecap="round"
            stroke="#fecd02"
            fill="transparent"
            strokeWidth={0.83333}
          />
        </G>
      </G>
    </G>
    <Defs>
      <LinearGradient x1={0.5} y1={0} x2={0.5} y2={1} id="a">
        <Stop stopColor="#fecd02" offset={0} />
        <Stop stopColor="#dda017" offset={1} />
      </LinearGradient>
    </Defs>
  </Svg>
)
