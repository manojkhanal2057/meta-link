
import { Component } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Replace with error monitoring in production.
    if (import.meta.env.DEV) {
      console.error("MetaLink rendering error:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[65vh] items-center justify-center bg-[#f3f9fd] px-5 py-16">
          <div className="w-full max-w-lg rounded-[28px] border border-[#dcecf5] bg-white p-9 text-center shadow-xl">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-red-50 text-red-500">
              <AlertTriangle size={30} />
            </div>

            <h1 className="mt-6 text-2xl font-black text-[#082d50]">
              Something went wrong.
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              We couldn't display this page.
              Please refresh or return to the homepage.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-full bg-[#082d50] px-6 py-3 text-sm font-bold text-white"
              >
                <RefreshCw size={17} />
                Try Again
              </button>

              <a
                href="/"
                className="inline-flex items-center rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-[#082d50]"
              >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
