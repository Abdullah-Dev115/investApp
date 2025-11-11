import { Circle, Svg } from 'react-native-svg';

const MenuDotsVertical = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}>
    <Circle cx={12} cy={2} r={2} />
    <Circle cx={12} cy={12} r={2} />
    <Circle cx={12} cy={22} r={2} />
  </Svg>
);
export default MenuDotsVertical;
