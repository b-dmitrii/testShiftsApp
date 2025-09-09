import { type IColors } from './IColors';

const Colors: IColors = {
    branded: {
        black: '#000000',
        lightGrey: '#F8F8F8',
        background: '#ECECEC',
    },
    button: {
        primaryBackground: '#000000',
        disabled: '#E6E6E6',
        secondaryBackground: '#C9C9C9',
        tertiaryBackground: '#E1E1E1',
        text: {
            primary: '#FFFFFF',
            primaryDisabled: '#D9D9D9',
            secondary: '#464646',
            disabled: '#C6C6C6',
            tertiary: '#666666',
            transparent: '#000000',
        },
    },
    error: {
        inputBorder: '#D91528',
        background: 'rgba(230, 184, 188, 1)',
    },
    success: {
        lightGreen: '#E8FFDD',
        darkGreen: '#006D23',
    },
    warning: {
        lightBrown: '#FFF2D2',
        brown: '#E0A91A',
    },
    input: {
        defaultBorder: '#F5F5F5',
        focusBorder: '#036FE3',
        placeholder: '#9E9E9E',
        label: '#676767',
        error: '#D91528',
        disableBackground: '#F5F5F5',
        disableText: '#D2D2D2',
    },

    // TODO дефолтные (вне UI-Kit)
    white: '#FFFFFF',
    transparent: 'transparent',
    separatorColor: 'rgba(60, 60, 67, 0.86)',
};

export default Colors;
