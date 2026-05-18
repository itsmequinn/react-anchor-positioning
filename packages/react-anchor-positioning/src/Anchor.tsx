import type { ReactNode } from 'react'

interface AnchorProps {
  children : ReactNode
}

export default function Anchor( {
  children,
} : AnchorProps ) {
  return children
}
