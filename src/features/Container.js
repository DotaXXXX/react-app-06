import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

export default styled(Container)`
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 0;
`;

function Container({ className, children }) {
  return <main className={className}>{children}</main>;
}

Container.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node.isRequired
};
