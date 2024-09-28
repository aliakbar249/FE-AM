import { Children } from 'react';
import PropTypes from 'prop-types';

const Show = ({ children }) => {
  let when = null;
  let otherwise = null;

  Children.forEach(children, (child) => {
    // Check if the child is a valid React element before accessing props
    if (!React.isValidElement(child)) return;

    if (child.props.isTrue === undefined) {
      otherwise = child;
    } else if (!when && child.props.isTrue === true) {
      when = child;
    }
  });

  return when || otherwise;
};

Show.propTypes = {
  children: PropTypes.node.isRequired
};

Show.When = ({ isTrue, children }) => (isTrue ? children : null);

Show.When.propTypes = {
  isTrue: PropTypes.bool,
  children: PropTypes.node
};

Show.Else = ({ render, children }) => {
  return render ? render() : children;
};

Show.Else.propTypes = {
  render: PropTypes.func, // Expect render to be a function returning a node
  children: PropTypes.node
};

export default Show;
