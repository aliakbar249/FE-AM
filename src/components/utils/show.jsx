import React, { Children } from 'react';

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

Show.When = ({ isTrue, children }) => (isTrue ? children : null);
Show.When.displayName = 'ShowWhen';

Show.Else = ({ render, children }) => {
  return render ? render() : children;
};

export default Show;
