'use client'

import styled, { keyframes, css } from 'styled-components'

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
  max-width: 600px;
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

const Button = styled.button<{ $primary?: boolean }>`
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

export default function Home() {
  return (
    <Container>
      <Card>
        <Badge>styled-components + Next.js SSR</Badge>
        <Title>SSR Demo</Title>
        <Description>
          This page uses styled-components with the Sanity last-resort fork
          for optimized server-side rendering. All styles are automatically
          injected during SSR without any registry boilerplate.
        </Description>
        <div>
          <Button $primary onClick={() => alert('Primary button clicked!')}>
            Primary Action
          </Button>
          <Button onClick={() => alert('Secondary button clicked!')}>
            Secondary
          </Button>
        </div>
      </Card>
    </Container>
  )
}
