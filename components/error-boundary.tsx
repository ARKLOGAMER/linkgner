'use client'

import { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2D3436] to-[#1e2426] p-4">
            <div className="bg-[#F5F3EF] rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
              <div className="text-6xl mb-4">⚠️</div>
              <h1 className="text-3xl font-bold text-[#2D3436] mb-4">
                Oops! Something went wrong
              </h1>
              <p className="text-[#636E72] mb-6">
                {this.state.error?.message || 'An unexpected error occurred'}
              </p>
              <button
                onClick={() => {
                  this.setState({ hasError: false })
                  window.location.href = '/'
                }}
                className="bg-[#2D3436] text-white px-8 py-3 rounded-xl hover:bg-[#1e2426] transition font-semibold"
              >
                Go to Home
              </button>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}
