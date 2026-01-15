import {
  BloodType,
  OptionMedical,
  Relationship,
} from '../screens/Event/JoinChallengesForm'
import { PaymentMethodType } from '../screens/Event/components/PaymentMethod'

import { ServceType } from '../screens/Ride/RideScreen'
import {
  DiscoverIcon,
  RideIcon,
  ProfileIcon,
  EnjoyIcon,
  PostIcon,
  ChallengeIcon,
  HotspotIcon,
  MoreHomeIcon,
  BicycleRouteIcon,
  WalkRouteIcon,
} from '../theme/svgs'
import { Accident } from '../theme/svgs/Accident'
import BikeTransport from '../theme/svgs/BikeTransport'
import { DangerZone } from '../theme/svgs/DangerZone'
import { DiscoverSelectedIcon } from '../theme/svgs/DiscoverSelected'
import { Enforcement } from '../theme/svgs/Enforcement'
import { EnjoySelectedIcon } from '../theme/svgs/EnjoySelected'
import { GoodFood } from '../theme/svgs/GoodFood'
import { Hazard } from '../theme/svgs/Hazard'
import Insurance from '../theme/svgs/Insurance'
import Mechanic from '../theme/svgs/Mechanic'
import { NeedHelp } from '../theme/svgs/NeedHelp'
import { ProfileSelectedIcon } from '../theme/svgs/ProfileSelected'
import { ReportMap } from '../theme/svgs/ReportMap'
import { RideSelectedIcon } from '../theme/svgs/RideSelected'
import { RoadWorks } from '../theme/svgs/RoadWorks'
import { AED } from '../theme/svgs/poi/AED'
import { ANE } from '../theme/svgs/poi/ANE'
import { BikeParking } from '../theme/svgs/poi/BikeParking'
import { BikeRental } from '../theme/svgs/poi/BikeRental'
import { BikeShop } from '../theme/svgs/poi/BikeShop'
import { BikeTrails } from '../theme/svgs/poi/BikeTrails'
import { Shelter } from '../theme/svgs/poi/Shelter'
import { Toilet } from '../theme/svgs/poi/Toilet'
import { VendingMachines } from '../theme/svgs/poi/VendingMachines'
import { WaterFountains } from '../theme/svgs/poi/WaterFountains'
import { WildLife } from '../theme/svgs/WildLife'
import { ShowersIcon } from '../theme/svgs/poi/ShowersIcon'
import { BikeKioskIcon } from '../theme/svgs/poi/BikeKioskIcon'
import { BikeRentailIcon } from '../theme/svgs/poi/BikeRentailIcon'
import { BikeTrailsIcon } from '../theme/svgs/poi/BikeTrailsIcon'
import { PetrolIcon } from '../theme/svgs/poi/PetrolIcon'
import { PdogIcon } from '../theme/svgs/poi/PdogIcon'

export const Tab = [
  {
    id: 1,
    icon: DiscoverIcon,
    iconSelected: DiscoverSelectedIcon,
    label: 'home.explore',
    navigation: 'Home',
  },
  {
    id: 2,
    icon: RideIcon,
    iconSelected: RideSelectedIcon,
    label: 'home.move',
    navigation: 'OneMapRide',
  },
  {
    id: 3,
    icon: EnjoyIcon,
    iconSelected: EnjoySelectedIcon,
    label: 'home.enjoy',
    navigation: 'Enjoy',
  },
  {
    id: 4,
    icon: ProfileIcon,
    iconSelected: ProfileSelectedIcon,
    label: 'home.youTab',
    navigation: 'Profile',
  },
]

export const HomeTab = [
  { id: 1, title: 'home.home', icon: PostIcon },
  { id: 2, title: 'home.challenges', icon: ChallengeIcon },
  { id: 3, title: 'home.hotspot', icon: HotspotIcon },
  { id: 4, title: 'home.more', icon: MoreHomeIcon },
]

export const BottomMore = [
  { id: 1, title: 'home.insurance', icon: Insurance },
  { id: 2, title: `home.mechanicOnDemand`, icon: Mechanic },
  { id: 3, title: 'home.bikeTransport', icon: BikeTransport },
]

export const HomeHashTag = [
  { id: 1, title: '#RIDESAFESTAYSAFE' },
  { id: 2, title: '#SAFETYTIPS' },
  { id: 3, title: '#CYCLINGLAW' },
  { id: 4, title: '#POPULAR ROUTES' },
  { id: 5, title: '#GARDENS' },
  { id: 6, title: '#WILD BOAR' },
]

export const gender = [
  { id: 0, name: 'Male', value: 'male' },
  { id: 1, name: 'Female', value: 'Female' },
  { id: 2, name: 'Other', value: 'other' },
]

export const relationShipRider = [
  { id: 0, name: 'Father', value: Relationship.Father },
  { id: 1, name: 'Mother', value: Relationship.Mother },
  { id: 2, name: 'Brother', value: Relationship.Brother },
  { id: 3, name: 'Sister', value: Relationship.Sister },
  { id: 4, name: 'Spouse/Partner', value: Relationship.Spouse },
  { id: 5, name: 'Guardian', value: Relationship.Guardian },
  { id: 6, name: 'Others', value: Relationship.Others },
]

export const bloodType = [
  { id: 0, name: 'A+', value: BloodType.APlus },
  { id: 1, name: 'A-', value: BloodType.AMinus },
  { id: 2, name: 'B+', value: BloodType.BPlus },
  { id: 3, name: 'B-', value: BloodType.BMinus },
  { id: 4, name: 'O+', value: BloodType.OPlus },
  { id: 5, name: 'O-', value: BloodType.OMinus },
  { id: 6, name: "Don't know", value: BloodType.DontKnow },
]

export const optionMedical = [
  { id: 0, name: 'No', value: OptionMedical.No },
  { id: 1, name: 'Yes', value: OptionMedical.Yes },
]

export const privacy = [
  { id: 0, name: 'Default', value: 'Default' },
  { id: 1, name: 'Do not reveal avatar', value: 'Do not reveal avatar' },
]

export const privacyPolicy = [
  {
    name: 'interAndDef',
    terms: [
      {
        name: 'interpretation',
        description: 'descriptionInter',
      },
      {
        name: 'definitions',
        description: 'descriptiondef',
      },
    ],
  },
  {
    name: 'collectUseData',
    terms: [
      {
        name: 'typeOfData',
        terms: [
          {
            name: 'personData',
            description: 'descriptionPersonData',
          },
          {
            name: 'useData',
            description: 'descriptionUseData',
          },
          {
            name: 'thirdParty',
            description: 'descriptionThirdParty',
          },
          {
            name: 'informationCollect',
            description: 'descriptionInfomationCollect',
          },
        ],
      },
      {
        name: 'usePersonData',
        description: 'descriptionUsePersonData',
      },
      {
        name: 'retentionData',
        description: 'descriptionRetentionData',
      },
      {
        name: 'transferData',
        description: 'descriptionTransferData',
      },
      {
        name: 'deletePersonData',
        description: 'descriptionDeletePersonData',
      },
      {
        name: 'disclosurePersonData',
        terms: [
          {
            name: 'bussinessTran',
            description: 'descriptionBussinessTran',
          },
          {
            name: 'lawEnforcement',
            description: 'descriptionLawEnforcement',
          },
          {
            name: 'otherLegal',
            description: 'descriptionOtherLegal',
          },
        ],
      },
      {
        name: 'securityPersonData',
        description: 'descriptionSecurityPersonData',
      },
    ],
  },
  {
    name: 'childrenPrivacy',
    description: 'descriptionChildrenPrivacy',
  },
  {
    name: 'linkOtherWebsite',
    description: 'descriptionLinkOtherWebsite',
  },
  {
    name: 'changesPolicy',
    description: 'descriptionChangesPolicy',
  },
  {
    name: 'contactUs',
    description: 'descriptionContactUs',
  },
]

export const service = [
  {
    title: 'Joy Stop',
    type: ServceType.Stop,
  },
]

export const POI = [
  {
    title: 'AEDs',
    type: 'AEDs',
    icon: AED,
  },
  {
    title: 'Water Coolers',
    type: 'water_coolers',
    icon: WaterFountains,
  },
  {
    title: 'A&E',
    type: 'A_E',
    icon: ANE,
  },
  {
    title: 'Shelters',
    type: 'shelters',
    icon: Shelter,
  },
  {
    title: 'Showers',
    type: 'showers',
    icon: ShowersIcon,
  },
  {
    title: 'Toilets',
    type: 'toilets',
    icon: Toilet,
  },
  {
    title: 'Bike parking',
    type: 'bike_parking',
    icon: BikeParking,
  },
  {
    title: 'Bike shop',
    type: 'bike_shop',
    icon: BikeShop,
  },
  {
    title: 'Bike Kiosk',
    type: 'bike_kiosk',
    icon: BikeKioskIcon,
  },
  {
    title: 'Bike Rental',
    type: 'bike_rental',
    icon: BikeRentailIcon,
  },
  {
    title: 'Bike Trials',
    type: 'bike_trails',
    icon: BikeTrailsIcon,
  },
  {
    title: 'Vending Machine',
    type: 'vending_machine',
    icon: VendingMachines,
  },
  {
    title: 'Petrol Stations',
    type: 'petrol_stations',
    icon: PetrolIcon,
  },
  {
    title: 'Dog Parks',
    type: 'dog_parks',
    icon: PdogIcon,
  },
]

export const mobilityModeArr = [
  { id: 1, name: 'Walk', value: 'walk' },
  { id: 2, name: 'Hike', value: 'hike' },
  { id: 3, name: 'Run', value: 'run' },
  { id: 4, name: 'Road Cycle', value: 'cycle' },
  { id: 5, name: 'Foldable Bike', value: 'foldable_bike' },
  { id: 6, name: 'Mountain Bike', value: 'mountain_bike' },
  { id: 7, name: 'Gravel Bike', value: 'gravel_bike' },
  { id: 8, name: 'Time Trial/Triathlon Bike', value: 'time_trial_bike' },
  { id: 9, name: 'Fixie Bike', value: 'fixie_bike' },
  { id: 10, name: 'BMX Bike', value: 'bmx_bike' },
  { id: 11, name: 'Cargo Bike', value: 'cargo_bike' },
  { id: 12, name: 'Recumbent Bike', value: 'recumbent_bike' },
  { id: 13, name: 'Tandem Bike', value: 'tandem_bike' },
  { id: 14, name: 'Unicycle', value: 'unicycle' },
  { id: 15, name: 'PennyFarthing', value: 'penny_farthing' },
  { id: 16, name: 'Skateboard', value: 'skateboard' },
  { id: 17, name: 'Inline Skating', value: 'inline_skating' },
  { id: 18, name: 'Kick Scooter', value: 'kick_scooter' },
  { id: 19, name: 'PMD', value: 'pmd' },
  { id: 20, name: 'PAB (Electric Bikes)', value: 'electric_bike' },
  { id: 21, name: 'PMA', value: 'pma' },
  { id: 22, name: 'Motorised Wheelchair', value: 'motorised_wheelchair' },
  { id: 23, name: 'Train/Bus', value: 'train_bus' },
]

export const paymentMethodList = [
  {
    id: '1',
    title: 'Card',
    type: PaymentMethodType.Stripe,
  },
  {
    id: '2',
    title: 'Google Pay',
    type: PaymentMethodType.GooglePay,
  },
  {
    id: '3',
    title: 'Apple Pay',
    type: PaymentMethodType.ApplePay,
  },
  // {
  //   id: '4',
  //   title: 'Pay Now',
  //   type: PaymentMethodType.PayNow,
  // },
]

export const modeRoute = [
  {
    id: 'cycle',
    title: 'Cycle',
    icon: BicycleRouteIcon,
  },
  {
    id: 'walk',
    title: 'Walk',
    icon: WalkRouteIcon,
  },
]

export const selfCollection = [
  { id: 1, name: 'Pick up', value: 'pickup' },
  // { id: 2, name: 'Delivery', value: 'delivery' },
]

export const revealAvt = [
  { id: 0, name: 'Go Incognito', value: 0 },
  { id: 1, name: 'Show Avatar', value: 1 },
  { id: 2, name: 'Share Live Location', value: 2 },
]

export const color = [
  { id: 'Soft Gray', value: '#D3D3D3' },
  { id: 'Blush Pink', value: '#FFC0CB' },
  { id: 'Lavender', value: '#E6E6FA' },
  { id: 'Mint Green', value: '#98FF98' },
  { id: 'Light Blue', value: '#ADD8E6' },
  { id: 'Navy Blue', value: '#001F3F' },
  { id: 'Vivid Gold', value: '#F1CA1D' },
  { id: 'Coral', value: '#FF7F50' },
  { id: 'Taupe', value: '#8B8589' },
  { id: 'Terracotta', value: '#E2725B' },
  { id: 'Olive Green', value: '#808000' },
  { id: 'Charcoal', value: '#36454F' },
]

export const reportArr = [
  {
    name: 'NEED HELP',
    description: null,
    icon: NeedHelp,
    key_name: 'need_help',
  },
  {
    name: 'ACCIDENT',
    description: null,
    icon: Accident,
    key_name: 'road_accident',
  },
  {
    name: 'ENFORCEMENT',
    description: null,
    icon: Enforcement,
    key_name: 'bike_accident',
  },
  {
    name: 'WILD LIFE',
    description: null,
    icon: WildLife,
    key_name: 'wild_life',
  },
  {
    name: 'HAZARD',
    description: null,
    icon: Hazard,
    key_name: 'hazard',
  },
  {
    name: 'REPORT MAP',
    description: null,
    icon: ReportMap,
    key_name: 'report_map',
  },
  {
    name: 'ROAD WORKS',
    description: null,
    icon: RoadWorks,
    key_name: 'road_works',
  },
  {
    name: 'GOOD FOOD',
    description: null,
    icon: GoodFood,
    key_name: 'good_food',
  },
  {
    name: 'DANGER ZONE',
    description: null,
    icon: DangerZone,
    key_name: 'danger_zone',
  },
]
