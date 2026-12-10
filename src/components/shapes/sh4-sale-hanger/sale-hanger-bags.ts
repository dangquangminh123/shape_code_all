const lettering = {
  S: 'M51 5L54 1H66V25H52C49 16 43 11 33 11C26 11 21 14 21 20C21 27 29 30 42 33' +
    'C59 37 68 43 68 57C68 69 59 77 43 77C31 77 23 73 18 69L15 75H3V49H17' +
    'C20 60 27 66 40 66C48 66 52 63 52 57C52 50 44 49 33 46C13 41 6 34 6 21' +
    'C6 9 16 0 32 0C40 0 46 2 51 5Z',
  A: 'M26 0H45L65 63H73V76H43V63H49L46 52H24L21 63H29V76H0V63H8L27 11H20V0Z' +
    'M28 39H42L35 17Z',
  L: 'M1 0H37V12H28V64H50L54 47H68L65 76H1V64H10V12H1Z',
  E: 'M1 0H66V23H52L50 12H28V30H44L46 23H56V49H46L44 42H28V64H51L54 52H68L66 76H1V64H10V12H1Z',
} as const;

// Draw the two inner bags first so the outer ones overlap them as in the reference.
export const bags = [
  { letter: 'A', x: 180, y: 179, height: 116, angle: 9, sway: 3, delay: 540,
    light: '#ffb836', dark: '#ed7e00', path: lettering.A },
  { letter: 'L', x: 260, y: 183, height: 124, angle: 0, sway: 2.4, delay: 640,
    light: '#ef1322', dark: '#a50415', path: lettering.L },
  { letter: 'S', x: 99, y: 175.5, height: 124, angle: 10, sway: 3.7, delay: 450,
    light: '#91c4b9', dark: '#2f9a99', path: lettering.S },
  { letter: 'E', x: 349, y: 180, height: 124, angle: -10, sway: 3.2, delay: 760,
    light: '#4fa6cb', dark: '#03334d', path: lettering.E },
] as const;
