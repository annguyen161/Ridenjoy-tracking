import { getStateFromPath } from '@react-navigation/native'
import { Linking } from 'react-native'

const config = {
  screens: {
    Tab: {
      screens: {
        Profile: 'Profile',
        Home: 'Home',
      },
    },
    SignIn: 'SignIn',
    SignUp: 'SignUp',
  },
}

export const prefixLinks = {
  prefixes: [
    `${process.env.APP_LINKS}://`,
    `https://${process.env.APP_LINKS}`,
  ],
  // Custom function to subscribe to incoming links
  subscribe(listener) {
    // Listen to incoming links from deep linking
    const linkingSubscription = Linking.addEventListener('url', ({ url }) => {
      listener(url)
    })

    return () => {
      // Clean up the event listeners
      linkingSubscription.remove()
    }
  },
  getStateFromPath: (path: string, opt: any) => {
    // logic
    return getStateFromPath(path, opt)
  },
  async getInitialURL() {
    return Linking.getInitialURL()
  },

  config,
}
