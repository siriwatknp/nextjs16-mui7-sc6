'use client'

import styled, { keyframes, css } from 'styled-components'
import { Button as MuiButton, Chip, Stack } from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`

const Card = styled.div`
  background: white;
  border-radius: 16px;
  padding: 3rem;
  max-width: 700px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: ${fadeIn} 0.6s ease-out;
`

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  animation: ${fadeIn} 0.8s ease-out 0.2s backwards;
`

const Description = styled.p`
  font-size: 1.125rem;
  color: #4a5568;
  line-height: 1.7;
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.8s ease-out 0.4s backwards;
`

const StyledButton = styled.button<{ $primary?: boolean }>`
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  margin-right: 1rem;
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.8s ease-out 0.6s backwards;

  ${props => props.$primary ? css`
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;

    &:hover {
      animation: ${pulse} 0.6s ease-in-out;
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }
  ` : css`
    background: transparent;
    color: #667eea;
    border: 2px solid #667eea;

    &:hover {
      background: #667eea;
      color: white;
    }
  `}
`

const Badge = styled.span`
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #f0f4ff;
  color: #667eea;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  animation: ${fadeIn} 0.8s ease-out backwards;
`

const Section = styled.div`
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e2e8f0;

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
`

const SectionTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 1rem;
`

export default function Home() {
  return (
    <Container>
      <Card>
        <Badge>styled-components + MUI + Next.js SSR</Badge>
        <Title>SSR Integration Demo</Title>
        <Description>
          This page demonstrates styled-components + Material UI integration using
          the Sanity last-resort fork for optimized SSR. All styles inject automatically
          without registry boilerplate.
        </Description>

        <Section>
          <SectionTitle>styled-components Buttons</SectionTitle>
          <div>
            <StyledButton $primary onClick={() => alert('SC Primary clicked!')}>
              Primary Action
            </StyledButton>
            <StyledButton onClick={() => alert('SC Secondary clicked!')}>
              Secondary
            </StyledButton>
          </div>
        </Section>

        <Section>
          <SectionTitle>Material UI Components</SectionTitle>
          <Stack spacing={2} direction="row" sx={{ mb: 2 }}>
            <MuiButton variant="contained" color="primary">
              MUI Contained
            </MuiButton>
            <MuiButton variant="outlined" color="secondary">
              MUI Outlined
            </MuiButton>
            <MuiButton variant="text" startIcon={<FavoriteIcon />}>
              With Icon
            </MuiButton>
          </Stack>
          <Stack spacing={1} direction="row">
            <Chip label="MUI Chip" color="primary" />
            <Chip label="Clickable" color="secondary" onClick={() => alert('Chip clicked!')} />
            <Chip label="Deletable" onDelete={() => alert('Deleted!')} />
          </Stack>
        </Section>
      </Card>
    </Container>
  )
}
