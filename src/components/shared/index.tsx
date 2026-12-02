import styled from '@emotion/styled';
import { Contract, SignatureTemplate, SpendableUtxo, ConstructorArgument, Network, ContractType } from 'cashscript';
import { decodeCashAddress, decodeCashAddressFormatWithoutPrefix } from '@bitauth/libauth';

export const ColumnFlex = styled.div`
  display: flex;
  flex-direction: column;
`;
export const RowFlex = styled.div`
  display: flex;
  flex-direction: row;
`;

export interface Wallet {
  walletName: string;
  privKey: Uint8Array;
  privKeyHex: string;
  pubKeyHex: string;
  pubKeyHashHex: string;
  address: string;
  testnetAddress: string;
  utxos: SpendableUtxo[];
}

export interface ContractInfo {
  contract: Contract;
  utxos: SpendableUtxo[] | undefined;
  args: Array<ConstructorArgument | string>;
}

export interface NamedUtxo extends SpendableUtxo {
  name: string;
}

export interface WalletUtxo extends NamedUtxo {
  walletIndex: number;
}

export interface ContractUtxo extends NamedUtxo {
  contract: Contract;
}

export interface TinyContractObj {
  contractName: string;
  contractType: ContractType;
  artifactName: string;
  network: Network;
  args: (string | ConstructorArgument)[];
}

export function readAsType(value: string, type: string) {
  if (type === 'int') {
    try {
      if (value == '-') return ''; // don't error on minus sign
      return BigInt(value);
    } catch (error) {
      alert('Should only have numbers in the integer field');
    }
    return '';
  } else if (type === 'bool') {
    return value === 'true';
  } else if (type === 'sig') {
    try {
      return new SignatureTemplate(value);
    } catch (e) {
      return value;
    }
  } else if (type === 'bytes20') {
    let addressInfo;

    if (value.startsWith('bitcoincash:') || value.startsWith('bchtest:')) {
      addressInfo = decodeCashAddress(value);
    } else if (value.startsWith('q') || value.startsWith('p')) {
      addressInfo = decodeCashAddressFormatWithoutPrefix(value, ['bitcoincash', 'bchtest']);
    }

    if (addressInfo === undefined || typeof addressInfo === 'string') {
      return value;
    }

    return addressInfo.payload;
  } else {
    return value;
  }
}

export function readAsConstructorType(value: string, type: string) {
  if (type === 'int') {
    try {
      if (value == '-') return ''; // don't error on minus sign
      return BigInt(value);
    } catch (error) {
      alert('Should only have numbers in the integer field');
    }
    return '';
  } else if (type === 'bool') {
    return value === 'true';
  } else if (type === 'bytes20') {
    let addressInfo;

    if (value.startsWith('bitcoincash:') || value.startsWith('bchtest:')) {
      addressInfo = decodeCashAddress(value);
    } else if (value.startsWith('q') || value.startsWith('p')) {
      addressInfo = decodeCashAddressFormatWithoutPrefix(value, ['bitcoincash', 'bchtest']);
    }

    if (addressInfo === undefined || typeof addressInfo === 'string') {
      return value;
    }

    return addressInfo.payload;
  } else {
    return value;
  }
}

export function isHexString(value: string): boolean {
  return /^[0-9a-fA-F]+$/.test(value) && value.length % 2 === 0 && value.length > 0;
}

export function hexToUint8Array(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes;
}

export const ExplorerString = {
  mainnet: 'https://explorer.bitcoin.com/bch',
  testnet: 'http://testnet.imaginary.cash',
  staging: 'https://testnet4.imaginary.cash',
  testnet3: 'http://testnet.imaginary.cash',
  testnet4: 'https://testnet4.imaginary.cash',
  chipnet: 'https://chipnet.imaginary.cash',
  regtest: '',
};
