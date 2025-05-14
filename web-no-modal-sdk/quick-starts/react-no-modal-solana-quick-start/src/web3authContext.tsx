// IMP START - Quick Start
import { WEB3AUTH_NETWORK, type Web3AuthNoModalOptions } from "@web3auth/no-modal";
// IMP END - Quick Start

// IMP START - Dashboard Registration
const clientId = "BAS4B9cHfGZ147TYTOhKfnahOwCOtSRz_9Ce2aOQWYn8eYKKmEMQJUYdsokqpk_YGvfA3sKymOcNJnBIYUGuRfs"; // get from https://dashboard.web3auth.io
// IMP END - Dashboard Registration

// IMP START - Instantiate SDK
const web3AuthOptions: Web3AuthNoModalOptions = {
  clientId,
  web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_MAINNET,
  authBuildEnv: "testing",
  defaultChainId: "0x67",
};
// IMP END - Instantiate SDK

// IMP START - Instantiate SDK
const web3AuthContextConfig = {
  web3AuthOptions
};
// IMP END - Instantiate SDK

export default web3AuthContextConfig;
