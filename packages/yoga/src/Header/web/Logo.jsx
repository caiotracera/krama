import React from 'react';
import { elementType } from 'prop-types';

import KramaLogo from './KramaLogo';

const Logo = ({ customLogo: CustomLogo = null }) =>
  CustomLogo ? <CustomLogo /> : <KramaLogo />;

Logo.propTypes = {
  customLogo: elementType,
};

export default Logo;
