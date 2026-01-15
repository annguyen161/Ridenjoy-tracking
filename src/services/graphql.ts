import { gql } from '@apollo/client'

export const mutationUpdate = gql`
  mutation ($id: String!, $current_position: [Float]!, $mode: String!) {
    updateUserCurrentPositionMutation(
      id: $id
      current_position: $current_position
      mode: $mode
    ) {
      username
      current_position
      mode
    }
  }
`

export const queryUsersOnMap = gql`
  query {
    usersOnMapQuery {
      id
      username
      current_position
      is_sos
      icon_path
    }
  }
`
