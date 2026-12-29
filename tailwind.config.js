const v=n=>`var(--${n})`;
export default {content:['./index.html','./src/**/*.{ts,tsx}'],theme:{extend:{fontFamily:{sans:['Inter','system-ui','sans-serif']},colors:{bg:v('bg'),side:v('side'),card:v('card'),line:v('line'),ink:v('ink'),muted:v('muted'),accent:v('accent'),onaccent:v('onaccent')}}},plugins:[]};
