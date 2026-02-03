export interface ImageProcessingRequest {
    imageUrl?: string;
    imageBase64?: string;
    mimeType?: string;
    prompt?: string;
    model?: string;
    temperature?: number;
    maxTokens?: number;
}
export interface ImageAnalysisResult {
    description: string;
    objects: Array<{
        name: string;
        confidence: number;
        boundingBox?: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
    }>;
    textContent?: string[];
    sceneUnderstanding: string;
    metadata: {
        processingTime: number;
        modelUsed: string;
        imageSize: {
            width: number;
            height: number;
        };
        mimeType: string;
    };
    componentHierarchy?: UIComponent[];
    cssStyles?: CSSStyles;
    layoutInfo?: LayoutInfo;
    responsiveBreakpoints?: ResponsiveBreakpoint[];
    accessibilityInfo?: AccessibilityInfo;
    reactComponentStructure?: ReactComponentStructure;
    vueComponentStructure?: VueComponentStructure;
}
export interface UIComponent {
    id: string;
    type: string;
    tagName: string;
    className?: string;
    role?: string;
    ariaLabel?: string;
    textContent?: string;
    children: UIComponent[];
    styles: ComponentStyles;
    boundingBox: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    stateVariants?: StateVariant[];
}
export interface ComponentStyles {
    fontFamily?: string;
    fontSize?: string;
    fontWeight?: string | number;
    lineHeight?: string;
    textAlign?: string;
    textDecoration?: string;
    textTransform?: string;
    color?: string;
    backgroundColor?: string;
    borderColor?: string;
    borderStyle?: string;
    borderWidth?: string;
    padding?: string;
    margin?: string;
    paddingTop?: string;
    paddingRight?: string;
    paddingBottom?: string;
    paddingLeft?: string;
    marginTop?: string;
    marginRight?: string;
    marginBottom?: string;
    marginLeft?: string;
    width?: string;
    height?: string;
    minWidth?: string;
    minHeight?: string;
    maxWidth?: string;
    maxHeight?: string;
    borderRadius?: string;
    borderTopLeftRadius?: string;
    borderTopRightRadius?: string;
    borderBottomLeftRadius?: string;
    borderBottomRightRadius?: string;
    boxShadow?: string;
    display?: string;
    position?: string;
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
    zIndex?: number;
    flex?: string;
    flexGrow?: number;
    flexShrink?: number;
    flexBasis?: string;
    alignSelf?: string;
    order?: number;
    opacity?: number;
    cursor?: string;
    transition?: string;
    transform?: string;
}
export interface StateVariant {
    state: string;
    styles: Partial<ComponentStyles>;
}
export interface CSSStyles {
    globalStyles?: string;
    componentStyles?: Record<string, string>;
    colorPalette?: ColorPalette;
    typographySystem?: TypographySystem;
    spacingSystem?: SpacingSystem;
    breakpoints?: BreakpointSystem;
}
export interface ColorPalette {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    neutrals: string[];
}
export interface TypographySystem {
    fontFamily: string;
    headings: {
        h1: TypographyStyle;
        h2: TypographyStyle;
        h3: TypographyStyle;
        h4: TypographyStyle;
        h5: TypographyStyle;
        h6: TypographyStyle;
    };
    body: TypographyStyle;
    buttons: TypographyStyle;
    inputs: TypographyStyle;
}
export interface TypographyStyle {
    fontFamily: string;
    fontSize: string;
    fontWeight: string | number;
    lineHeight: string;
    letterSpacing?: string;
}
export interface SpacingSystem {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
}
export interface BreakpointSystem {
    mobile: string;
    tablet: string;
    desktop: string;
    large: string;
}
export interface LayoutInfo {
    containerType: 'flex' | 'grid' | 'block' | 'inline-block' | 'absolute' | 'relative';
    flexContainer?: FlexContainer;
    gridContainer?: GridContainer;
    positioning?: Positioning;
}
export interface FlexContainer {
    flexDirection: 'row' | 'column' | 'row-reverse' | 'column-reverse';
    justifyContent: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
    alignItems: 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';
    alignContent: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'stretch';
    flexWrap: 'nowrap' | 'wrap' | 'wrap-reverse';
    gap: string;
}
export interface GridContainer {
    gridTemplateColumns: string;
    gridTemplateRows: string;
    gridTemplateAreas: string;
    gridColumnGap: string;
    gridRowGap: string;
    gap: string;
    justifyItems: 'start' | 'end' | 'center' | 'stretch';
    alignItems: 'start' | 'end' | 'center' | 'stretch';
    justifyContent: 'start' | 'end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
    alignContent: 'start' | 'end' | 'center' | 'space-between' | 'space-around' | 'stretch';
}
export interface Positioning {
    type: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
}
export interface ResponsiveBreakpoint {
    name: string;
    minWidth: string;
    maxWidth?: string;
    layoutChanges: LayoutChange[];
}
export interface LayoutChange {
    componentId: string;
    property: string;
    value: string;
}
export interface AccessibilityInfo {
    semanticStructure: SemanticStructure;
    contrastRatios: ContrastRatio[];
    focusManagement: FocusManagement;
    screenReaderCompatibility: ScreenReaderCompatibility;
}
export interface SemanticStructure {
    headingHierarchy: string[];
    landmarkRoles: string[];
    formLabels: string[];
    interactiveElements: string[];
}
export interface ContrastRatio {
    elementId: string;
    foregroundColor: string;
    backgroundColor: string;
    ratio: number;
    meetsWCAG: boolean;
}
export interface FocusManagement {
    focusOrder: string[];
    visibleFocusIndicators: boolean;
    keyboardNavigable: boolean;
}
export interface ScreenReaderCompatibility {
    ariaAttributes: string[];
    altTextCoverage: number;
    landmarkCoverage: number;
}
export interface ReactComponentStructure {
    componentName: string;
    props: Record<string, any>;
    state: Record<string, any>;
    hooks: ReactHook[];
    jsxStructure: string;
    imports: string[];
    exports: string[];
}
export interface ReactHook {
    name: string;
    parameters: string[];
    usage: string;
}
export interface VueComponentStructure {
    componentName: string;
    props: Record<string, any>;
    data: Record<string, any>;
    methods: VueMethod[];
    template: string;
    script: string;
    style: string;
}
export interface VueMethod {
    name: string;
    parameters: string[];
    returnType: string;
}
export interface MCPTool {
    name: string;
    description: string;
    inputSchema: Record<string, any>;
}
export interface MCPResource {
    uri: string;
    mimeType: string;
    name: string;
    description: string;
}
export interface MCPPrompt {
    name: string;
    description: string;
    content: string;
}
//# sourceMappingURL=index.d.ts.map