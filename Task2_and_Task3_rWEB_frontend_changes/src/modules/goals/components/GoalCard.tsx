import React from 'react'
import styled from 'styled-components'
import { Goal } from '../../../types/Goal'

type Props = {
  goal: Goal
  onClick: () => void
}

const Container = styled.div`
  cursor: pointer;
`

const Icon = styled.h1`
  font-size: 5.5rem;
`

export default function GoalCard(props: Props) {
  const { goal, onClick } = props

  return (
    <Container key={goal.id} onClick={onClick}>
      <Icon>{goal.icon}</Icon>
    </Container>
  )
}
