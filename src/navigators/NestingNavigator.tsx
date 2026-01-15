import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import SplashScreen from '../screens/Splash/SplashScreen'
import { RootStackParamList } from '../../@types/navigation'
import WellcomeScreen from '../screens/Welcome/WelcomeScreen'
import SigninScreen from '../screens/Auth/SigninScreen'
import SignupScreen from '../screens/Auth/SignupScreen'
import ForgetScreen from '../screens/Auth/ForgetScreen'
import VerificationScreen from '../screens/Auth/VerificationScreen'
import ResetPasswordScreen from '../screens/Auth/ResetPasswordScreen'
import TabScreen from '../screens/Tabs/TabScreen'
import ProfileSettingScreen from '../screens/Profile/ProfileSettingScreen'
import MyProfileScreen from '../screens/Profile/MyProfileScreen'
import { TermPolicy } from '../screens/Profile/TermPolicy'
import ShareJoyScreen from '../screens/Ride/ShareJoyScreen'
import AddLocationScreen from '../screens/Ride/AddLocationScreen'
import MyRideScreen from '../screens/Profile/MyRideScreen'
import TripHistoryScreen from '../screens/Profile/TripHistoryScreen'
import TagPeopleScreen from '../screens/Ride/TagPeopleScreen'
import MyCoinsScreen from '../screens/Profile/MyCoinsScreen'
import DetailEventScreen from '../screens/Event/DetailEventScreen'
import AddLabelScreen from '../screens/Ride/AddLabelScreen'
import NotificationListScreen from '../screens/Profile/NotificationListScreen'
import MyRewardsScreen from '../screens/Profile/MyRewardsScreen'
import CollectPointScreen from '../screens/Event/CollectPointScreen'
import LeaderBoardScreen from '../screens/Event/LeaderBoardScreen'
import MyPostScreen from '../screens/Profile/MyPostScreen'
import DetailPostScreen from '../screens/Home/DetailPostScreen'
import DetailProductScreen from '../screens/Product/DetailProductScreen'
import CheckoutScreen from '../screens/Order/CheckoutScreen'
import OrderScreen from '../screens/Order/OrderScreen'
import MerchantRedemptionScreen from '../screens/Profile/MerchantRedemptionScreen'
import { JoinChallengesForm } from '../screens/Event/JoinChallengesForm'
import { useSelector } from 'react-redux'
import { accountSelector } from '../store/selector/AccountSelector'
import DetailShopScreen from '../screens/Shop/DetailShopScreen'
import MyCartScreen from '../screens/Cart/MyCartScreen'
import SearchProductScreen from '../screens/Product/SearchProductScreen'
import MyOrderScreen from '../screens/Order/MyOrderScreen'
import OrderDetailScreen from '../screens/Order/OrderDetailScreen'
import WebViewScreen from '../screens/WebView/WebViewScreen'
import { ChangePassword } from '../screens/Profile/ChangePassword'
import { ContactUs } from '../screens/Profile/ContactUs'

const MainStack = createStackNavigator<RootStackParamList>()

// @refresh reset
const NestingNavigator = () => {
  const account = useSelector(accountSelector)
  return (
    <MainStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={
        account?.loggedIn && !account?.firstVisit ? 'Wellcome' : 'Tab'
      }
    >
      <MainStack.Screen name="Splash" component={SplashScreen} />
      <MainStack.Screen name="Wellcome" component={WellcomeScreen} />
      <MainStack.Screen name="Tab" component={TabScreen} />
      <MainStack.Screen name="SignIn" component={SigninScreen} />
      <MainStack.Screen name="SignUp" component={SignupScreen} />
      <MainStack.Screen
        name="ProfileSetting"
        component={ProfileSettingScreen}
      />
      <MainStack.Screen name="MyProfile" component={MyProfileScreen} />
      <MainStack.Screen name="Forget" component={ForgetScreen} />
      <MainStack.Screen name="Verification" component={VerificationScreen} />
      <MainStack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <MainStack.Screen name="TermPolicy" component={TermPolicy} />
      <MainStack.Screen
        name="ShareJoy"
        component={ShareJoyScreen}
        initialParams={{ listTagPeople: [], listHashtag: [] }}
      />
      <MainStack.Screen name="AddLocation" component={AddLocationScreen} />
      <MainStack.Screen name="MyRide" component={MyRideScreen} />
      <MainStack.Screen name="TripHistory" component={TripHistoryScreen} />
      <MainStack.Screen name="TagPeople" component={TagPeopleScreen} />
      <MainStack.Screen name="MyCoins" component={MyCoinsScreen} />
      <MainStack.Screen name="DetailEvent" component={DetailEventScreen} />
      <MainStack.Screen name="AddLabel" component={AddLabelScreen} />
      <MainStack.Screen
        name="JoinChallengesForm"
        component={JoinChallengesForm}
      />
      <MainStack.Screen
        name="NotificationList"
        component={NotificationListScreen}
      />
      <MainStack.Screen name="MyRewards" component={MyRewardsScreen} />
      <MainStack.Screen name="CollectPoint" component={CollectPointScreen} />
      <MainStack.Screen name="LeaderBoard" component={LeaderBoardScreen} />
      <MainStack.Screen name="MyPost" component={MyPostScreen} />
      <MainStack.Screen name="DetailPost" component={DetailPostScreen} />
      <MainStack.Screen name="DetailProduct" component={DetailProductScreen} />
      <MainStack.Screen name="Checkout" component={CheckoutScreen} />
      <MainStack.Screen name="Order" component={OrderScreen} />
      <MainStack.Screen
        name="MerchantRedemption"
        component={MerchantRedemptionScreen}
      />
      <MainStack.Screen name="DetailShop" component={DetailShopScreen} />
      <MainStack.Screen name="MyCart" component={MyCartScreen} />
      <MainStack.Screen name="SearchProduct" component={SearchProductScreen} />
      <MainStack.Screen name="MyOrder" component={MyOrderScreen} />
      <MainStack.Screen name="OrderDetail" component={OrderDetailScreen} />
      <MainStack.Screen name="WebView" component={WebViewScreen} />
      <MainStack.Screen name="ChangePassword" component={ChangePassword} />
      <MainStack.Screen name="ContactUs" component={ContactUs} />
    </MainStack.Navigator>
  )
}

export default NestingNavigator
