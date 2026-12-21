"use client";

import { Component, type ReactNode } from "react";

/** Reports an error inside the 3D scene and removes the scene. The rest of the page stays. */
export class SceneBoundary extends Component<{
  onError: () => void;
  children: ReactNode;
}> {
  state = { hasFailed: false };

  static getDerivedStateFromError() {
    return { hasFailed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasFailed ? null : this.props.children;
  }
}
