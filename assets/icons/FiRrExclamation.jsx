import Svg, { Path, Rect } from 'react-native-svg';

const Exclamation = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={props.className}
    {...props}>
    <Path d="M12 0a12 12 0 1 0 12 12A12.013 12.013 0 0 0 12 0m0 22a10 10 0 1 1 10-10 10.01 10.01 0 0 1-10 10" />
    <Path d="M12 5a1 1 0 0 0-1 1v8a1 1 0 0 0 2 0V6a1 1 0 0 0-1-1" />
    <Rect width={2} height={2} x={11} y={17} rx={1} />
  </Svg>
);
export default Exclamation;
