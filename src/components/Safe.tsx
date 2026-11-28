import { Component, type ReactNode } from 'react'

/** If one section throws on some browser, drop just that section instead of blanking the page */
export default class Safe extends Component<{ children: ReactNode; name: string }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error(`[${this.props.name}] failed to render`, error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
