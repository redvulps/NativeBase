import { jest } from '@jest/globals';

const createMockAnimatedHelper = () => {
  const API = {
    addAnimatedEventToView: jest.fn(),
    addListener: jest.fn(),
    connectAnimatedNodeToView: jest.fn(),
    connectAnimatedNodes: jest.fn(),
    createAnimatedNode: jest.fn(),
    disableQueue: jest.fn(),
    disconnectAnimatedNodeFromView: jest.fn(),
    disconnectAnimatedNodes: jest.fn(),
    dropAnimatedNode: jest.fn(),
    extractAnimatedNodeOffset: jest.fn(),
    flattenAnimatedNodeOffset: jest.fn(),
    flushQueue: jest.fn(),
    getValue: jest.fn(),
    removeAnimatedEventFromView: jest.fn(),
    removeListener: jest.fn(),
    restoreDefaultValues: jest.fn(),
    setAnimatedNodeOffset: jest.fn(),
    setAnimatedNodeValue: jest.fn(),
    setWaitingForIdentifier: jest.fn(),
    startAnimatingNode: jest.fn(),
    startListeningToAnimatedNodeValue: jest.fn(),
    stopAnimation: jest.fn(),
    stopListeningToAnimatedNodeValue: jest.fn(),
    unsetWaitingForIdentifier: jest.fn(),
  };

  let tagCounter = 1;
  let animationCounter = 1;

  return {
    API,
    nativeEventEmitterWarnOnce: jest.fn(),
    nativeEventEmitterAddListener: jest.fn(),
    nativeEventEmitterRemoveListener: jest.fn(),
    generateNewNodeTag: jest.fn(() => tagCounter++),
    generateNewAnimationId: jest.fn(() => animationCounter++),
    assertNativeAnimatedModule: jest.fn(),
    shouldUseNativeDriver: jest.fn().mockReturnValue(false),
    shouldSignalBatch: false,
    transformDataType: jest.fn((value) => value),
    nativeEventEmitter: {
      addListener: jest.fn(),
      removeListener: jest.fn(),
    },
  };
};

jest.mock('react-native/src/private/animated/NativeAnimatedHelper', () =>
  createMockAnimatedHelper()
);

jest.mock(
  'react-native/Libraries/Animated/NativeAnimatedHelper',
  () => createMockAnimatedHelper(),
  {
    virtual: true,
  }
);
