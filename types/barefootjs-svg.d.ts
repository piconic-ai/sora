// @barefootjs/jsx's <svg> types lack preserveAspectRatio (used by PrintSheets).
import '@barefootjs/jsx/jsx-runtime'

declare module '../node_modules/@barefootjs/jsx/src/html-types' {
  interface SVGPresentationAttributes {
    preserveAspectRatio?: string
  }
}
