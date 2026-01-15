import React, { useEffect } from 'react'
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native'
import { StripeProvider } from '@stripe/stripe-react-native'
import { BackHandler, StatusBar } from 'react-native'
import { useTheme } from '../hooks'
import NestingNavigator from './NestingNavigator'
import { prefixLinks } from '../ultis/DeppLinks'

const ApplicationNavigator = () => {
  const { darkMode, NavigationTheme } = useTheme()
  const navigationRef = useNavigationContainerRef()

  useEffect(() => {
    //cancel back action in app
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true
    )

    return () => {
      backHandler.remove()
    }
  }, [])

  return (
    <NavigationContainer
      theme={NavigationTheme}
      ref={navigationRef}
      linking={prefixLinks}
    >
      <StripeProvider
        publishableKey={process.env.STRIPE_PUBLIC_KEY as string}
        merchantIdentifier={process.env.MERCHANT_IDENTIFIER_STRIPE}
        stripeAccountId={process.env.STRIPE_ACCOUNT_ID} //using for go live
      >
        <StatusBar
          translucent
          backgroundColor={'transparent'}
          barStyle={darkMode ? 'light-content' : 'dark-content'}
        />
        <NestingNavigator />
      </StripeProvider>
    </NavigationContainer>
  )
}

export default ApplicationNavigator
