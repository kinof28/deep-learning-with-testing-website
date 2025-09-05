const ActivationFunctions = {
  sigmoid: {
    func: (x) => 1 / (1 + Math.exp(-x)),
    derivative: (x) => x * (1 - x),
  },
  tanh: {
    func: (x) => Math.tanh(x),
    derivative: (x) => 1 - x * x,
  },
  relu: {
    func: (x) => Math.max(x, 0),
    derivative: (x) => (x > 0 ? 1 : 0),
  },
  leakyRelu: {
    func: (x) => Math.max(x, x * 0.1),
    derivative: (x) => (x > 0 ? 1 : 0.1),
  },
};

export default ActivationFunctions;
