import { type FC } from 'react';
import { type SvgProps } from 'react-native-svg';

export interface IIconProps {
    size?: number;
    color?: string;
    style?: string;
    fill?: string;
}

interface IconProps extends Omit<SvgProps, 'fill'> {
    size?: number;
    width?: number;
    height?: number;
    color?: string;
}

export type IconComponentType = FC<IconProps>;
