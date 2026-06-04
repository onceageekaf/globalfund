import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Application error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-paper px-6">
          <div className="max-w-md rounded-xl border border-line bg-surface p-8 text-center shadow-card">
            <h1 className="font-serif text-xl font-semibold text-ink">Something went wrong</h1>
            <p className="mt-3 text-sm text-ink-soft">
              The command centre could not load. Please refresh the page or try again later.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full border border-line-strong bg-paper px-4 py-2 text-sm font-medium text-teal hover:border-teal hover:bg-teal-soft"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
