import { Component } from 'react';
import Button from './Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error:', error);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto my-12 max-w-3xl rounded-3xl bg-white/90 p-8 shadow-xl shadow-slate-200">
          <h1 className="text-3xl font-black text-ink">Something went wrong</h1>
          <p className="mt-4 text-slate-700">
            We are unable to render this section right now. Refresh to restore the app and keep tracking your footprint.
          </p>
          <Button onClick={this.handleReload} className="mt-6">
            Reload app
          </Button>
        </section>
      );
    }

    return this.props.children;
  }
}
