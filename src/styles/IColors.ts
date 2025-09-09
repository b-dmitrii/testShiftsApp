interface IBaseColors {
    [key: string]: string | IBaseColors;
}

export interface IColors extends IBaseColors {
    branded: {
        black: string;
        lightGrey: string;
        background: string;
    };
    button: {
        primaryBackground: string;
        secondaryBackground: string;
        tertiaryBackground: string;
        disabled: string;
        text: {
            primary: string;
            primaryDisabled: string;
            secondary: string;
            tertiary: string;
            disabled: string;
            transparent: string;
        };
    };
    error: {
        inputBorder: string;
        background: string;
    };
    success: {
        lightGreen: string;
        darkGreen: string;
    };
    warning: {
        lightBrown: string;
        brown: string;
    };
    input: {
        defaultBorder: string;
        focusBorder: string;
        placeholder: string;
        label: string;
        error: string;
        disableBackground: string;
        disableText: string;
    };

    white: string;
    transparent: string;
    separatorColor: string;
}
