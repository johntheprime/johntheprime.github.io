import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled UI error", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container not-found">
          <div>
            <p className="not-found__code">Oops</p>
            <h1>Something went wrong</h1>
            <p>
              The page hit an unexpected error. Reload the page or head back
              home.
            </p>
            <div className="not-found__actions">
              <button
                type="button"
                className="button button--primary"
                onClick={() => window.location.reload()}
              >
                Reload
              </button>
              <a className="button button--ghost" href="/">
                Back home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
