import React from 'react';
import PropTypes from 'prop-types';

export default function Container({ children }) {
  return (
    <main>{children}</main>
  );
}

Container.propTypes = {
  children: PropTypes.node.isRequired
};
