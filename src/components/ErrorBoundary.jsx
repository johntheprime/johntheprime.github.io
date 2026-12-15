import { Component } from "react";

const DEFAULT_COPY = {
  code: "Oops",
  title: "Something went wrong",
  body: "The page hit an unexpected error. Reload the page or head back home.",
  reload: "Reload",
  backHome: "Back home",
};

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
      const copy = this.props.copy ?? DEFAULT_COPY;

      return (
        <div className="container not-found">
          <div>
            <p className="not-found__code">{copy.code}</p>
            <h1>{copy.title}</h1>
            <p>{copy.body}</p>
            <div className="not-found__actions">
              <button
                type="button"
                className="button button--primary"
                onClick={() => window.location.reload()}
              >
                {copy.reload}
              </button>
              <a className="button button--ghost" href={this.props.homePath ?? "/"}>
                {copy.backHome}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
