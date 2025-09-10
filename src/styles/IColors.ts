interface IBaseColors {
  [key: string]: string | IBaseColors;
}

export interface IColors extends IBaseColors {
  lightGray: string;
  darkGray: string;
  white: string;
  black: string;
  orange: string;
  transparent: string;
  separatorColor: string;
}
