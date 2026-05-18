import { createTheme, defaultVariantColorsResolver, type VariantColorsResolver, parseThemeColor, rgba, rem, darken } from '@mantine/core';
import classes from './Theme.module.css';

const variantColorResolver: VariantColorsResolver = (input) => {
    const defaultResolvedColors = defaultVariantColorsResolver(input);
    const parsedColor = parseThemeColor({
        color: input.color || input.theme.primaryColor,
        theme: input.theme,
    });

    if (input.variant === 'light') {
        return {
            background: rgba(parsedColor.value, 0.1),
            hover: rgba(parsedColor.value, 0.15),
            border: `1px solid ${parsedColor.value}`,
            color: darken(parsedColor.value, 0.1),
        };
    }

    if (input.variant === 'default') {
        return {
            ...defaultResolvedColors,
            background: 'rgba(255,255,255,0.75)',
            hover: 'rgba(0,0,0,0.05)',
            mixBlendMode: 'screen',
        }
    }

    if (input.variant === 'secondary') {
        return {
            ...defaultResolvedColors,
            background: 'var(--mantine-color-gray-1)',
            color: 'var(--mantine-color-black)'
        }
    }

    if (input.variant === 'subtle') {
        return {
            ...defaultResolvedColors,
            color: 'var(--mantine-color-black)',
            hover: 'rgba(0,0,0,0.05)',
        }
    }

    if (input.variant === 'black') {
        return {
            ...defaultResolvedColors,
            background: input.theme.colors.neutral[9],
            color: 'white',
            hover: 'var(--mantine-color-neutral-8)',
        }
    }

    return defaultResolvedColors;
};

export const theme = createTheme({
    variantColorResolver,
    fontFamily: 'Open Sans, sans-serif',
    headings: {
        fontFamily: 'Open Sans, sans-serif',
        fontWeight: '600',
        sizes: {
            h1: { fontSize: rem(36) },
            h2: { fontSize: rem(28) },
            h3: { fontSize: rem(22) },
            h4: { fontSize: rem(18) },
        },
    },
    fontSizes: {
        xs: rem(12),
        sm: rem(14),
        md: rem(16),
        lg: rem(18),
        xl: rem(20),
    },
    colors: {
        red: [
            "#fdf2f2",
            "#fad9d9",
            "#f2a8a8",
            "#e87272",
            "#de4444",
            "#d11d1d",
            "#a81717",
            "#821212",
            "#570c0c",
            "#300606",
        ],
        neutral: [
            "#f5f4f2",
            "#e8e6e3",
            "#d1cec9",
            "#c4c1bb",
            "#9e9a93",
            "#7a7670",
            "#555149",
            "#3d3a35",
            "#2d2a26",
            "#1a1815"
        ],
    },
    black: "neutral.9",
    primaryColor: 'red',
    primaryShade: 5,
    defaultRadius: 'md',
    autoContrast: true,
    luminanceThreshold: 0.5,
    components: {
        Card: {
            classNames: {
                root: classes.card,
            },
        },
        AppShell: {
            styles: {
                header: {
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(7px)',
                    borderBottom: '1px solid var(--mantine-color-gray-1)',
                },
            },
        },
    },
})