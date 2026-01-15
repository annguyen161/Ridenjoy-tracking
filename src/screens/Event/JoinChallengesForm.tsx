import {
  HStack,
  Text,
  VStack,
  View,
  Input as InputNativeBase,
  Pressable,
  Checkbox,
  Box,
} from 'native-base'
import { useTranslation } from 'react-i18next'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native'
import PhoneInput from 'react-native-phone-number-input'
import CountryPicker, { CountryCode } from 'react-native-country-picker-modal'
import {
  JoinChallengeResponse,
  useCreateStripePaymentMutation,
  useSubmitJoinChallengeMutation,
} from '../../services/modules/event'
import { formatDay } from '../../ultis/formatUtils'
import { RootStackScreenProps } from '../../../@types/navigation'
import { Colors } from '../../theme/Variables'
import { GoBack } from '../../theme/svgs'
import { Button, SelectCustom } from '../../components'
import { DropDown } from '../../theme/svgs/DropDown'
import { handleCheckOfOldDevice, scaleH, scaleW } from '../../ultis/Dimensions'
import {
  bloodType,
  gender,
  optionMedical,
  relationShipRider,
} from '../../ultis/Array'
import DateTimePicker from '@react-native-community/datetimepicker'
import { PaymentSummaryForm } from './components/PaymentSummaryForm'
import { PaymentMethod } from './components/PaymentMethod'
import { Insurance } from './components/Insurance'

export enum BloodType {
  APlus = 'A+',
  AMinus = 'A-',
  BPlus = 'B+',
  BMinus = 'B-',
  ABPlus = 'AB+',
  ABMinus = 'AB-',
  OPlus = 'O+',
  OMinus = 'O-',
  DontKnow = "Don't know",
}

export enum Relationship {
  Father = 'Father',
  Mother = 'Mother',
  Brother = 'Brother',
  Sister = 'Sister',
  Spouse = 'Spouse',
  Guardian = 'Guardian',
  Others = 'Others',
}

export enum OptionMedical {
  Yes = 1,
  No = 0,
}

export interface UserInfomation {
  name: string
  gender: string
  date_of_birth: string
  identification_number: string
  mobile_number: { code: string; number: string }
  nationality: string
  address: string
  unitNo: string
  postalCode: string
  emergency_contact_full_name: string
  emergency_contact_mobile_number: { code: string; number: string }
  blood_type: BloodType
  declare_medical: OptionMedical
  relationship_to_rider: Relationship
  existing: string
  gift_name: string
}

export const JoinChallengesForm = ({
  navigation,
  route,
}: RootStackScreenProps<'JoinChallengesForm'>) => {
  const { t } = useTranslation()
  const [category, setCategory] = useState<string>('')
  const [informationUser, setInfomationUser] =
    useState<Partial<UserInfomation> | null>({
      mobile_number: { code: '65', number: '' },
      emergency_contact_mobile_number: { code: '65', number: '' },
      nationality: 'Singapore',
    })
  const [showDatePicker, setShowDate] = useState<boolean>(false)
  const [submitJoinChallengesMutation, submitChallengesResult] =
    useSubmitJoinChallengeMutation()
  const [errorMessages, setErrorMessages] = useState<Array<string>>([])
  const scrollRef = useRef<ScrollView>()
  const [countryCode, setCountryCode] = useState<CountryCode>('SG')
  const [createStripePay, createStripePayResult] =
    useCreateStripePaymentMutation()

  const phoneInput = useRef<PhoneInput>(null)
  const [policy, setPolicy] = useState<{}>(
    route?.params?.detailEvent?.data_policy
      ? Object.keys(route?.params?.detailEvent?.data_policy).reduce(
          (acc, policy) => {
            acc[policy] = 0
            return acc
          },
          {}
        )
      : {}
  )
  const [showPaymentForm, setShowPaymentForm] = useState<boolean>(false)
  const [showPaymentMethod, setShowPaymentMethod] = useState<boolean>(false)
  const [showInsurance, setShowInsurance] = useState<boolean>(false)
  const categoryEvent = useMemo(() => {
    return route?.params?.detailEvent?.pricing_options?.map((item, index) => ({
      ...item,
      id: index,
      value: item?.name,
    }))
  }, [])
  const giftEvent = useMemo(() => {
    return route?.params?.detailEvent?.gift?.items?.map((item, index) => ({
      ...item,
      id: index,
      value: item?.name,
    }))
  }, [])

  useEffect(() => {
    if (createStripePayResult?.isSuccess) {
      setShowPaymentForm(false)
      setShowPaymentMethod(true)
    }
  }, [createStripePayResult])

  const onChangeDate = async (
    { type }: { type: string },
    currentDate: Date
  ) => {
    if (Platform.OS === 'android') {
      if (type === 'set') {
        setShowDate(false)
        setInfomationUser((prev) => {
          return {
            ...prev,
            date_of_birth: formatDay(currentDate),
          }
        })
      }
    } else {
      setInfomationUser((prev) => {
        return {
          ...prev,
          date_of_birth: formatDay(currentDate),
        }
      })
    }
  }

  const submitJoinChallenges = () => {
    const formData = new FormData()
    route?.params?.detailEvent?.id &&
      formData.append('event_id', route?.params?.detailEvent?.id)
    category && formData.append('category_events', category)
    informationUser?.name && formData.append('name', informationUser?.name)
    informationUser?.gender &&
      formData.append('gender', informationUser?.gender?.toLowerCase())
    informationUser?.date_of_birth &&
      formData.append('date_of_birth', informationUser?.date_of_birth)
    informationUser?.mobile_number?.number &&
      formData.append(
        'mobile_number',
        JSON.stringify(informationUser?.mobile_number)
      )
    informationUser?.nationality &&
      formData.append('nationality', informationUser?.nationality)
    informationUser?.address &&
      formData.append('address', informationUser?.address)
    informationUser?.unitNo &&
      formData.append('unit_no', informationUser?.unitNo)
    informationUser?.identification_number &&
      formData.append(
        'identification_number',
        informationUser?.identification_number
      )
    informationUser?.gift_name &&
      formData.append('gift_name', informationUser?.gift_name)
    policy && formData.append('data_policy', JSON.stringify(policy))
    submitJoinChallengesMutation(formData)
  }

  useEffect(() => {
    if (submitChallengesResult.isSuccess) {
      submitChallengesResult?.data?.content?.amount
        ? setShowPaymentForm(true)
        : navigation.replace('LeaderBoard', {
            detailEvent: route?.params?.detailEvent,
          })
    } else if (submitChallengesResult.isError) {
      console.log(
        'submitChallengesResult.data?.errors?.[0].message',
        setErrorMessages(
          submitChallengesResult.error?.data?.errors?.map((e) => e.error_code)
        )
      )
      scrollRef.current?.scrollTo({ x: 0, y: 0 })
    }
  }, [submitChallengesResult])

  return (
    <View padding={5} flex={1} paddingTop={10} backgroundColor={Colors.white}>
      {(submitChallengesResult?.isLoading ||
        createStripePayResult?.isLoading) && (
        <Modal transparent={true}>
          <View
            height={'100%'}
            backgroundColor={'rgba(0, 0, 0, 0.3)'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <ActivityIndicator
              size={'large'}
              color={Colors.circleButtonColor}
            />
          </View>
        </Modal>
      )}

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          flexDirection: 'row',
          height: 40 * scaleH,
          marginTop: handleCheckOfOldDevice() ? 0 : 10 * scaleH,
        }}
      >
        <GoBack />
        <View width={11} />
      </TouchableOpacity>

      <KeyboardAvoidingView
        style={{ flex: 1, flexDirection: 'column', justifyContent: 'center' }}
        behavior="padding"
        enabled
        keyboardVerticalOffset={30}
      >
        <ScrollView showsVerticalScrollIndicator={false} ref={scrollRef}>
          <View>
            <Text
              color={Colors.black}
              fontSize={20}
              fontWeight={'bold'}
              width={200}
            >
              Registration
            </Text>
          </View>

          {errorMessages && (
            <View padding={3}>
              {errorMessages.map((e, index) => (
                <View paddingY={1} key={index}>
                  <Text color={Colors.error}>{t(`home.${e}` as any)}</Text>
                </View>
              ))}
            </View>
          )}

          <VStack space="3">
            <Box>
              <Text color={Colors.textDayTime}>{t('home.category')}</Text>
              <SelectCustom
                data={categoryEvent}
                setValue={setCategory}
                placeholder="challengeForm.pleaseSelect"
                value={category as string}
                setError={() => {}}
                t={t}
              />
            </Box>

            <Box>
              <Text color={Colors.textDayTime}>{t('profileSetting.name')}</Text>
              <InputNativeBase
                py="3"
                px="5"
                borderWidth={1}
                borderRadius={7}
                borderColor={Colors.border}
                value={informationUser?.name ?? ''}
                onChangeText={(val) =>
                  setInfomationUser((prev) => {
                    return {
                      ...prev,
                      name: val,
                    }
                  })
                }
                backgroundColor={'transparent.500'}
                fontSize={14}
                color={Colors.text}
              />
            </Box>

            <Box>
              <Text color={Colors.textDayTime}>{t('home.bod')}</Text>
              <Pressable
                borderWidth={1}
                borderColor={Colors.border}
                bgColor="white"
                borderRadius={7}
                px="5"
                py="2.5"
                onPress={() => setShowDate(!showDatePicker)}
                flexDirection={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <Text
                  color={
                    Colors[
                      informationUser?.date_of_birth ? 'text' : 'textDayTime'
                    ]
                  }
                >
                  {informationUser?.date_of_birth
                    ? formatDay(informationUser?.date_of_birth)
                    : t('challengeForm.pleaseSelect')}
                </Text>
                <DropDown />
              </Pressable>
              {showDatePicker && (
                <DateTimePicker
                  value={
                    informationUser?.date_of_birth
                      ? new Date(informationUser?.date_of_birth)
                      : new Date()
                  }
                  mode="date"
                  onChange={onChangeDate}
                  display="spinner"
                  positiveButton={{
                    label: t('button.choose'),
                    textColor: Colors.text,
                  }}
                  negativeButton={{
                    label: t('button.cancel'),
                    textColor: Colors.text,
                  }}
                />
              )}
            </Box>

            <Box>
              <Text color={Colors.textDayTime}>
                {t('profileSetting.gender')}
              </Text>
              <SelectCustom
                data={gender}
                placeholder="challengeForm.pleaseSelect"
                setValue={(val) =>
                  setInfomationUser((prev) => {
                    return {
                      ...prev,
                      gender: val,
                    }
                  })
                }
                value={informationUser?.gender as string}
                setError={() => {}}
                t={t}
              />
            </Box>

            <Box>
              <Text color={Colors.textDayTime}>
                {t('challengeForm.phoneNumber')}
              </Text>

              <PhoneInput
                ref={phoneInput}
                defaultValue={''}
                defaultCode={'SG'}
                layout="first"
                placeholder=""
                onChangeText={(text) => {
                  setInfomationUser((prev) => {
                    return {
                      ...prev,
                      mobile_number: { ...prev?.mobile_number, number: text },
                    }
                  })
                }}
                onChangeCountry={(e) =>
                  setInfomationUser((prev) => {
                    return {
                      ...prev,
                      mobile_number: {
                        ...prev?.mobile_number,
                        code: e?.callingCode?.[0],
                      },
                    }
                  })
                }
                containerStyle={{
                  width: '100%',
                  borderColor: Colors.border,
                  borderWidth: 1,
                  borderRadius: 8 * scaleH,
                }}
                textContainerStyle={{
                  height: 50 * scaleH,
                }}
                codeTextStyle={{
                  fontSize: 16 * scaleH,
                  height:
                    Platform.OS === 'android' ? 25.5 * scaleH : 20 * scaleH,
                }}
                textInputStyle={{ fontSize: 16 * scaleH, height: 50 * scaleH }}
              />
            </Box>

            {route?.params?.detailEvent?.request_nationality === 1 && (
              <>
                <Box>
                  <Text color={Colors.textDayTime}>
                    {t('challengeForm.nationality')}
                  </Text>
                  <CountryPicker
                    onSelect={(e) => {
                      setInfomationUser((prev) => {
                        return {
                          ...prev,
                          nationality: e?.name,
                        }
                      })
                      setCountryCode(e?.cca2)
                    }}
                    countryCode={countryCode}
                    withFilter
                    withFlagButton
                    withCountryNameButton
                    containerButtonStyle={{
                      minHeight: 50 * scaleH,
                      justifyContent: 'center',
                      paddingLeft: 16 * scaleW,
                      borderWidth: 1,
                      borderColor: Colors.border,
                      width: '100%',
                      borderRadius: 12 * scaleH,
                    }}
                  />
                </Box>

                <Box>
                  <Text color={Colors.textDayTime}>{t('profile.address')}</Text>
                  <InputNativeBase
                    py="3"
                    px="5"
                    borderWidth={1}
                    borderRadius={7}
                    borderColor={Colors.border}
                    value={informationUser?.address ?? ''}
                    backgroundColor={'transparent.500'}
                    fontSize={14}
                    color={Colors.text}
                    onChangeText={(val) =>
                      setInfomationUser((prev) => {
                        return {
                          ...prev,
                          address: val,
                        }
                      })
                    }
                  />
                </Box>

                <Box>
                  <Text color={Colors.textDayTime}>
                    {t('challengeForm.unitNo')}
                  </Text>
                  <InputNativeBase
                    py="3"
                    px="5"
                    borderWidth={1}
                    borderRadius={7}
                    borderColor={Colors.border}
                    value={informationUser?.unitNo ?? ''}
                    keyboardType="numeric"
                    backgroundColor={'transparent.500'}
                    fontSize={14}
                    color={Colors.text}
                    onChangeText={(val) =>
                      setInfomationUser((prev) => {
                        return {
                          ...prev,
                          unitNo: val,
                        }
                      })
                    }
                  />
                </Box>

                <Box>
                  <Text color={Colors.textDayTime} marginTop={12 * scaleH}>
                    {t('challengeForm.postalCode')}
                  </Text>
                  <InputNativeBase
                    py="3"
                    px="5"
                    borderWidth={1}
                    borderRadius={7}
                    borderColor={Colors.border}
                    keyboardType="numeric"
                    value={informationUser?.postalCode ?? ''}
                    backgroundColor={'transparent.500'}
                    fontSize={14}
                    color={Colors.text}
                    onChangeText={(val) =>
                      setInfomationUser((prev) => {
                        return {
                          ...prev,
                          postalCode: val,
                        }
                      })
                    }
                  />
                </Box>
              </>
            )}
          </VStack>

          <VStack alignItems="center" pt={5}>
            <HStack>
              <Text color={Colors.blackText}>{t('home.NRIC_or_passort')} </Text>
              <Text color={Colors.greyText}>{t('home.last_4_digits')}</Text>
            </HStack>

            <InputNativeBase
              py="3"
              px="5"
              my="2.5"
              borderWidth={1}
              borderRadius={7}
              borderColor={Colors.border}
              value={informationUser?.identification_number ?? ''}
              backgroundColor={'transparent.500'}
              fontSize={14}
              color={Colors.text}
              maxLength={4}
              onChangeText={(val) =>
                setInfomationUser((prev) => {
                  return {
                    ...prev,
                    identification_number: val,
                  }
                })
              }
            />
          </VStack>

          <Button
            title={t('button.submit')}
            colorTitle={Colors.white}
            customContainer={{
              backgroundColor:
                Object.values(policy)?.filter((value) => value === 0)
                  ?.length !== 0
                  ? Colors.circleButtonBackground
                  : Colors.green1000,
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 30,
            }}
            disabled={
              Object.values(policy)?.filter((value) => value === 0)?.length !==
              0
            }
            onPress={() => submitJoinChallenges()}
          />
        </ScrollView>
        {showPaymentForm && (
          <PaymentSummaryForm
            t={t}
            setShowPaymentForm={setShowPaymentForm}
            data={
              submitChallengesResult?.data
                ?.content as JoinChallengeResponse['content']
            }
            createStripePay={createStripePay}
          />
        )}
      </KeyboardAvoidingView>
      {showPaymentMethod && (
        <PaymentMethod
          t={t}
          type="event"
          onPressBack={() => {
            setShowPaymentMethod(false)
            setShowPaymentForm(true)
          }}
          event_id={route?.params?.detailEvent?.id}
          informationUser={{ ...informationUser, category_events: category }}
          createStripePayResult={createStripePayResult?.data?.content}
          onSuccessPayment={() =>
            route?.params?.detailEvent?.insurance?.status
              ? setShowInsurance(true)
              : navigation.replace('LeaderBoard', {
                  detailEvent: route?.params?.detailEvent,
                })
          }
        />
      )}
      {showInsurance && (
        <Insurance
          data={route?.params?.detailEvent?.insurance?.content}
          t={t}
          onPress={() =>
            navigation.replace('LeaderBoard', {
              detailEvent: route?.params?.detailEvent,
            })
          }
        />
      )}
    </View>
  )
}
