import { ClipPath, Defs, G, Path, Svg } from 'react-native-svg';

const Riyal = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 100 100"
    {...props}>
    <G fill="currentColor" clipPath="url(#a)">
      <Path d="M61.747 86.817A33.5 33.5 0 0 0 58.467 98l36.253-7.039A33.5 33.5 0 0 0 98 79.778zM94.72 69.874a33.5 33.5 0 0 0 3.279-11.183l-28.24 5.485V53.63l24.96-4.844a33.5 33.5 0 0 0 3.28-11.183l-28.24 5.481V5.158c-4.328 2.22-8.17 5.173-11.294 8.658v31.461L47.17 47.47V0C42.843 2.218 39 5.173 35.877 8.657v41.005l-25.27 4.905A33.5 33.5 0 0 0 7.324 65.75l28.552-5.542v13.28l-30.599 5.94A33.5 33.5 0 0 0 2 90.61l32.028-6.216c2.607-.496 4.848-1.904 6.305-3.841l5.874-7.954v-.002a4.82 4.82 0 0 0 .965-2.883V58.015l11.294-2.193v21.092l36.254-7.042z" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="currentColor" d="M2 0h96v98H2z" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default Riyal;
