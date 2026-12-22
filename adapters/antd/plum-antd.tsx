// Plum Pixel — Ant Design 6 adapter.
// Wrap the app in <PlumAntd> (after tokens.css is loaded). Every value comes from a --pp-* token:
// antd derives hover/active shades from its seed colours in JavaScript, so those are read from
// the page once at start-up; borders, shadows and fonts stay live CSS variables.
import * as React from "react"
import { ConfigProvider, type ThemeConfig } from "antd"
import type { ConfigProviderProps } from "antd"

const v = (name: string) => `var(--pp-${name})`
const mix = (name: string, pct: number) => `color-mix(in srgb, var(--pp-${name}) ${pct}%, transparent)`
const INK = `${v("border-ink")} solid ${v("neutral")}`

function readTokens() {
  const css = getComputedStyle(document.documentElement)
  const raw = (name: string) => css.getPropertyValue(`--pp-${name}`).trim()
  const rootPx = parseFloat(css.fontSize) || 16
  const px = (name: string) => {
    const s = raw(name)
    return s.endsWith("rem") ? parseFloat(s) * rootPx : parseFloat(s)
  }
  return { c: raw, px }
}

function buildTheme(): { theme: ThemeConfig; config: Omit<ConfigProviderProps, "theme" | "children"> } {
  const { c, px } = readTokens()
  const pill = px("radius-btn")
  // Phone / upright tablet (the same query as Tailwind's mobile: variant) gets the 48px touch height; read once at start-up like the seeds.
  const touch =
    typeof window !== "undefined" &&
    window.matchMedia(
      "(orientation: portrait) and (max-width: 1100px) and (pointer: coarse), (orientation: portrait) and (max-width: 639px)"
    ).matches
  const floating = { border: INK, boxShadow: v("shadow-pixel-sm"), borderRadius: px("radius-xl") }

  const theme: ThemeConfig = {
    cssVar: { key: "plum" },
    token: {
      // seeds (concrete values: antd computes shades from them)
      colorPrimary: c("primary"),
      colorInfo: c("info"),
      colorSuccess: c("success"),
      colorWarning: c("warning"),
      colorError: c("error"),
      colorTextBase: c("base-content"),
      colorBgBase: c("base-100"),
      colorLink: c("base-content"),
      // surfaces and text
      colorBgLayout: c("base-200"),
      colorBgContainer: c("base-100"),
      colorBgElevated: c("base-100"),
      colorBgSpotlight: c("neutral"),
      colorBgSolid: c("neutral"),
      colorText: c("base-content"),
      colorTextSecondary: c("ink-muted"),
      colorTextTertiary: c("ink-subtle"),
      colorTextQuaternary: c("ink-faint"),
      colorTextLightSolid: c("primary-content"),
      colorBorder: mix("base-content", 20),
      colorBorderSecondary: c("base-200"),
      colorSplit: c("base-200"),
      // type, shape, size
      fontFamily: "var(--font-pp-sans)",
      fontFamilyCode: "var(--font-pp-mono)",
      fontSize: 14,
      borderRadius: px("radius-lg"),
      borderRadiusSM: px("radius-sm"),
      borderRadiusLG: px("radius-2xl"),
      controlHeight: px(touch ? "control-md-touch" : "control-md"),
      controlHeightSM: px("control-sm"),
      controlHeightLG: px("control-lg"),
      boxShadow: v("shadow-pixel"),
      boxShadowSecondary: v("shadow-pixel-sm"),
      boxShadowTertiary: "none",
      motionDurationMid: v("duration-ui"),
    },
    components: {
      Button: {
        borderRadius: pill,
        borderRadiusSM: pill,
        borderRadiusLG: pill,
        fontWeight: 600,
        // side padding = half the height, like the shadcn version (md 20px, 24px on a phone; sm 16px; lg 32px)
        paddingInline: px(touch ? "space-6" : "space-5"),
        paddingInlineSM: px("space-4"),
        paddingInlineLG: px("space-8"),
        contentFontSizeLG: 18,
        primaryShadow: v("shadow-pixel-sm"),
        defaultShadow: v("shadow-pixel-sm"),
        dangerShadow: v("shadow-pixel-sm"),
        defaultBg: c("base-100"),
        defaultColor: c("base-content"),
        defaultBorderColor: c("neutral"),
        defaultHoverBg: c("paper-hover"),
        defaultHoverColor: c("base-content"),
        defaultHoverBorderColor: c("neutral"),
        defaultActiveBg: c("paper-hover"),
        defaultActiveColor: c("base-content"),
        defaultActiveBorderColor: c("neutral"),
        solidTextColor: c("neutral-content"),
        textHoverBg: mix("base-content", 20),
        primaryColor: c("primary-content"),
        dangerColor: c("error-content"),
      },
      Input: {
        borderRadius: pill,
        borderRadiusSM: pill,
        paddingInline: px("space-4"),
        inputFontSize: 16,
        hoverBorderColor: mix("base-content", 40),
        activeBorderColor: mix("base-content", 40),
        activeShadow: `0 0 0 2px ${v("base-100")}, 0 0 0 4px ${mix("base-content", 20)}`,
      },
      Select: {
        borderRadius: pill,
        borderRadiusSM: pill,
        borderRadiusLG: px("radius-xl"),
        fontWeightStrong: 600,
        hoverBorderColor: mix("base-content", 40),
        activeBorderColor: mix("base-content", 40),
        activeOutlineColor: mix("base-content", 20),
        optionSelectedBg: c("primary-soft"),
        optionSelectedFontWeight: 600,
        optionActiveBg: c("base-200"),
        optionHeight: 36,
        optionPadding: `${px("space-2")}px ${px("space-3")}px`,
      },
      DatePicker: {
        borderRadius: pill,
        borderRadiusSM: pill,
        borderRadiusLG: px("radius-xl"),
        hoverBorderColor: mix("base-content", 40),
        activeBorderColor: mix("base-content", 40),
        activeShadow: `0 0 0 2px ${v("base-100")}, 0 0 0 4px ${mix("base-content", 20)}`,
        cellHoverBg: c("base-200"),
        cellActiveWithRangeBg: c("primary-soft"),
      },
      Card: { headerFontSize: 16, bodyPadding: px("space-5"), headerPadding: px("space-5"), headerBg: "transparent" },
      Modal: { titleFontSize: 18, titleLineHeight: 28 / 18, contentBg: c("base-100"), headerBg: c("base-100") },
      Table: {
        headerBg: c("base-200"),
        headerColor: c("base-content"),
        headerSplitColor: "transparent",
        borderColor: c("base-200"),
        rowHoverBg: mix("base-300", 50),
        rowSelectedBg: c("primary-soft"),
        cellPaddingBlock: px("space-4"),
        cellPaddingInline: px("space-4"),
        cellFontSize: 14,
        headerBorderRadius: px("radius-2xl"),
      },
      Tabs: { inkBarColor: c("primary"), itemColor: c("ink-faint"), itemHoverColor: c("base-content"), itemSelectedColor: c("base-content"), itemActiveColor: c("base-content") },
      Segmented: {
        borderRadius: pill,
        borderRadiusSM: pill,
        borderRadiusXS: pill,
        controlHeight: px("control-sm") + 2 * px("space-1"),
        trackPadding: px("space-1"),
        trackBg: c("base-200"),
        itemColor: c("ink-faint"),
        itemHoverColor: c("base-content"),
        itemHoverBg: "transparent",
        itemSelectedBg: c("primary"),
        itemSelectedColor: c("primary-content"),
        boxShadowTertiary: "none",
      },
      // Plum's radio is a paper disc with an ink dot, the reverse of antd's: swap the two colours.
      Radio: {
        colorPrimary: c("base-100"),
        colorPrimaryHover: c("base-100"),
        colorWhite: c("base-content"),
        radioSize: 24,
        dotSize: 14,
        buttonBg: c("neutral"),
        buttonColor: c("neutral-content"),
        buttonSolidCheckedBg: c("primary"),
        buttonSolidCheckedHoverBg: c("primary-focus"),
        buttonSolidCheckedActiveBg: c("primary"),
        buttonSolidCheckedColor: c("primary-content"),
        borderRadius: pill,
        borderRadiusSM: pill,
        controlHeight: px("control-sm"),
        colorBorder: c("neutral"),
      },
      Checkbox: { colorPrimary: c("base-content"), colorPrimaryHover: c("base-content"), controlInteractiveSize: 24, borderRadiusSM: px("radius-lg"), colorWhite: c("base-100") },
      Switch: { colorPrimary: c("primary"), colorPrimaryHover: c("primary-focus"), trackHeight: 24, trackMinWidth: 48, handleSize: 20, trackPadding: 2, handleBg: c("base-100"), handleShadow: "none" },
      Slider: {
        railSize: 8,
        controlSize: 24,
        handleSize: 18,
        handleSizeHover: 18,
        handleLineWidth: 3,
        handleLineWidthHover: 3,
        railBg: mix("base-content", 10),
        railHoverBg: mix("base-content", 10),
        trackBg: c("primary"),
        trackHoverBg: c("primary-focus"),
        handleColor: c("primary"),
        handleActiveColor: c("primary-focus"),
      },
      Progress: { defaultColor: c("primary"), remainingColor: mix("neutral", 20), lineBorderRadius: pill },
      Tooltip: { borderRadius: px("radius-sm") },
      Alert: { borderRadiusLG: px("radius-2xl"), withDescriptionPadding: `${px("space-4")}px` },
      Tag: { borderRadiusSM: pill, defaultBg: c("base-200"), defaultColor: c("base-content") },
      Dropdown: { borderRadiusLG: px("radius-xl"), controlItemBgHover: c("base-200") },
    },
  }

  // Signature parts the tokens can't express, set through antd 6's semantic classNames/styles.
  const config: Omit<ConfigProviderProps, "theme" | "children"> = {
    wave: { disabled: true },
    button: {
      autoInsertSpace: false,
      styles: ({ props }) => {
        const solid = props.type === "primary" || props.variant === "solid"
        if (props.disabled) return {}
        if (props.type === "link") return { root: { textDecoration: "underline", textUnderlineOffset: 4, fontWeight: 400 } }
        if (props.danger && solid) return { root: { borderWidth: v("border-ink"), borderColor: v("neutral"), color: v("error-content") } }
        if (solid || props.type === "default" || (!props.type && !props.variant)) return { root: { borderWidth: v("border-ink"), borderColor: v("neutral") } }
        return {}
      },
    },
    card: { styles: { root: { border: INK, boxShadow: v("shadow-pixel"), overflow: "hidden" }, header: { borderBottom: "none", minHeight: 0, paddingTop: px("space-5") }, title: { fontWeight: 700 } } },
    modal: {
      centered: true,
      mask: { blur: false },
      classNames: { wrapper: "pp-antd-modal-wrap", container: "pp-antd-modal", footer: "pp-antd-modal-footer" },
      styles: { container: { border: INK, boxShadow: v("shadow-pixel"), padding: px("space-6") }, mask: { background: v("scrim") } },
    },
    select: { styles: { root: { fontWeight: 600 }, popup: { root: { ...floating, padding: px("space-1") * 1.5 } } } },
    datePicker: { styles: { popup: { container: floating } } },
    dropdown: { styles: { root: {} }, classNames: { root: "pp-antd-float" } },
    tooltip: { styles: { container: { boxShadow: "none", color: v("neutral-content"), fontSize: 14, padding: `${px("space-1")}px ${px("space-2")}px`, minHeight: 0 } } },
    table: { styles: { header: { cell: { fontSize: 12, lineHeight: "16px", fontWeight: 700, textTransform: "uppercase" } } } },
    radio: { styles: { icon: { borderColor: mix("base-content", 20) } } },
    alert: { styles: { root: { border: INK, boxShadow: v("shadow-pixel"), background: v("base-200"), color: v("base-content") }, icon: { color: v("base-content"), fontSize: 16 }, title: { fontWeight: 700, fontSize: 14 } } },
  }
  return { theme, config }
}

export function PlumAntd({ children }: { children: React.ReactNode }) {
  const [{ theme, config }] = React.useState(buildTheme)
  return (
    <ConfigProvider theme={theme} {...config}>
      {children}
    </ConfigProvider>
  )
}
