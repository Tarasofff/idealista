export const connectionErrorStatusCodes = [502, 501, 504, 407];
export const connectionErrorMessages = [
  'ConnectionRefused',
  'ERR_STREAM_PREMATURE_CLOSE',
  'SocksClient internal error',
  'ECONNREFUSED',
  'Proxy connection timed out',
  'ECONNRESET',
  'EHOSTUNREACH',
  'NotAllowed',
  'ETIMEDOUT',
  'TLS',
];

export const errorAttempts = {
  proxy: {
    attempts: 10,
  },
};
