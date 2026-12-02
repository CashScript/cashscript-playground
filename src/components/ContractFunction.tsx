import React, { useState, useEffect } from 'react';
import { AbiFunction, FunctionArgument, SignatureTemplate, Contract, Unlocker } from 'cashscript';
import { Form, InputGroup, Card } from 'react-bootstrap';
import { readAsType, Wallet } from './shared';

interface Props {
  contract: Contract;
  abi: AbiFunction;
  wallets: Wallet[];
  setInputUnlocker: (unlocker: Unlocker | undefined) => void;
}

const ContractFunction: React.FC<Props> = ({ contract, abi, wallets, setInputUnlocker }) => {
  const [functionArgs, setFunctionArgs] = useState<FunctionArgument[]>([]);
  const [unlockerError, setUnlockerError] = useState<string | undefined>(undefined);

  // The SDK validates the arguments when the unlocker is created, and since 0.14 it rejects
  // invalid hex strings and pubkeys that are not 33 or 65 bytes. Arguments are incomplete while
  // they are being typed (and a pubkey starts out empty), so an invalid argument clears the
  // input's unlocker and is reported below the arguments instead of throwing.
  function updateUnlocker(args: FunctionArgument[]) {
    try {
      setInputUnlocker(contract.unlock[abi.name](...args));
      setUnlockerError(undefined);
    } catch (error) {
      setInputUnlocker(undefined);
      setUnlockerError(error instanceof Error ? error.message : String(error));
    }
  }

  useEffect(() => {
    // Set default placeholder values for function arguments
    const newArgs =
      abi?.inputs.map((functionArg) => {
        switch (functionArg.type) {
          case 'int':
            return 0n;
          case 'bool':
            return false;
          case 'bytes':
            return '';
          default:
            // Handle bytesX types (e.g., bytes20, bytes32)
            if (functionArg.type.startsWith('bytes')) {
              const len = Number(functionArg.type.slice(5));
              if (len) return '00'.repeat(len);
            }
            return '';
        }
      }) || [];
    setFunctionArgs(newArgs);
    updateUnlocker(newArgs);
  }, [abi]);

  function fillPrivKey(i: number, walletIndex: string) {
    const argsCopy = [...functionArgs];
    // if no wallet is selected in select form
    if (isNaN(Number(walletIndex))) argsCopy[i] = '';
    else {
      argsCopy[i] = new SignatureTemplate(wallets[Number(walletIndex)].privKey);
    }
    setFunctionArgs(argsCopy);
    updateUnlocker(argsCopy);
  }

  const argumentFields =
    abi?.inputs.map((input, i) => (
      <InputGroup key={`${input.name}-parameter-${i}`}>
        {input.type === 'sig' ? (
          <>
            <Form.Control
              size="sm"
              id={`${input.name}-parameter-${i}`}
              disabled
              placeholder={`${input.type} ${input.name}`}
              aria-label={`${input.type} ${input.name}`}
            />
            <Form.Control as="select" size="sm" onChange={(event) => fillPrivKey(i, event.target.value)}>
              <option className="text-center" key={`NaN`} value={`NaN`}>
                select wallet
              </option>
              {wallets.map((wallet, walletIndex) => (
                <option className="text-center" key={`${walletIndex + wallet.walletName}`} value={`${walletIndex}`}>
                  {wallet.walletName}
                </option>
              ))}
            </Form.Control>
          </>
        ) : (
          <Form.Control
            size="sm"
            id={`${input.name}-parameter-${i}`}
            placeholder={`${input.type} ${input.name}`}
            aria-label={`${input.type} ${input.name}`}
            onChange={(event) => {
              const argsCopy = [...functionArgs];
              argsCopy[i] = readAsType(event.target.value, input.type);
              setFunctionArgs(argsCopy);
              updateUnlocker(argsCopy);
            }}
          />
        )}
      </InputGroup>
    )) || [];

  return (
    <div>
      {contract && (
        <Card style={{ marginBottom: '10px' }}>
          <Card.Body>
            <div style={{ marginBottom: '5px' }}>
              Unlocking Arguments ({contract.artifact.contractName + ' - ' + abi?.name})
            </div>
            <div>{argumentFields}</div>
            {unlockerError && (
              <div style={{ marginTop: '5px', color: '#b02a37', fontSize: '0.875em' }}>
                Invalid arguments: {unlockerError}
              </div>
            )}
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default ContractFunction;
