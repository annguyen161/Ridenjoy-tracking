import { ThemeVariables } from '../../@types/theme'

export default function ({}: ThemeVariables) {
  return {
    background: {
      wellcome: require('./assets/images/background/bg_wellcome.png'),
      background_welcome1: require('./assets/images/background/background_welcome1.jpg'),
      background_welcome2: require('./assets/images/background/background_welcome2.jpg'),
      background_welcome3: require('./assets/images/background/background_welcome3.jpg'),
      background_welcome4: require('./assets/images/background/background_welcome4.jpg'),
      background_authentication: require('./assets/images/background/background_authentication.jpg'),
    },
    profile: {
      profileHeader: require('./assets/images/profileHeader.png'),
      iconRiding: require('./assets/images/iconRiding.png'),
      bgMyCoins: require('./assets/images/bgMyCoins.png'),
    },
    ride: {
      level1: require('./assets/images/riderLevel1.png'),
    },
    events: {
      uploadImage: require('./assets/images/uploadImageRide.png'),
    },
    logo: {
      auth: require('./assets/images/logoApp.png'),
    },
    button: {
      sos: require('./assets/images/sos.jpeg'),
      report: require('./assets/images/report.jpeg'),
      uploadMoment: require('./assets/images/uploadMomemt.jpeg'),
    },
  }
}
