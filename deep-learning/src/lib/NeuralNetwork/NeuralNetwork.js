import ActivationFunctions from "./activationFunctions.js";
import { Matrix } from "./Matrix.js";

export class NeuralNetwork {
  constructor(inputNodes, hiddenNodes, outputNodes, learningRate = 0.1) {
    this.inputNodes = inputNodes;
    this.hiddenNodes = hiddenNodes;
    this.outputNodes = outputNodes;
    this.learningRate = learningRate;
    this.activationFunction = ActivationFunctions.sigmoid;
    //initialize weights and biases
    this.weightsIH = new Matrix(this.hiddenNodes, this.inputNodes).randomize();
    this.weightsHO = new Matrix(this.outputNodes, this.hiddenNodes).randomize();
    this.biasesH = new Matrix(this.hiddenNodes, 1).randomize();
    this.biasesO = new Matrix(this.outputNodes, 1).randomize();
  }
  setLearningRate(learningRate) {
    this.learningRate = learningRate;
  }
  setActivationFunction(activationFunction) {
    this.activationFunction = activationFunction;
  }
  predict(input) {
    const inputMatrix = Matrix.fromArray(input);
    const hidden = Matrix.dot(this.weightsIH, inputMatrix)
      .add(this.biasesH)
      .map(this.activationFunction.func);
    const output = Matrix.dot(this.weightsHO, hidden)
      .add(this.biasesO)
      .map(this.activationFunction.func);
    return output.toArray();
  }
  train(inputs, outputs) {
    const inputMatrix = Matrix.fromArray(inputs);
    const outputMatrix = Matrix.fromArray(outputs);
    const hidden = Matrix.dot(this.weightsIH, inputMatrix)
      .add(this.biasesH)
      .map(this.activationFunction.func);
    const output = Matrix.dot(this.weightsHO, hidden)
      .add(this.biasesO)
      .map(this.activationFunction.func);
    const outputError = Matrix.subtract(outputMatrix, output);

    const outputGradient = output
      .copy()
      .map(this.activationFunction.derivative)
      .multiply(outputError)
      .multiply(this.learningRate);
    this.biasesO.add(outputGradient);
    this.weightsHO.add(Matrix.dot(outputGradient, hidden.transpose()));

    const hiddenError = Matrix.dot(this.weightsHO.transpose(), outputError);
    const hiddenGradient = hidden
      .copy()
      .map(this.activationFunction.derivative)
      .multiply(hiddenError)
      .multiply(this.learningRate);
    this.biasesH.add(hiddenGradient);
    this.weightsIH.add(Matrix.dot(hiddenGradient, inputMatrix.transpose()));
  }
  //Mean Square Error
  calculateLoss(input, output) {
    const predicted = this.predict(input);
    let loss = 0;
    for (let i = 0; i < output.length; i++) {
      loss += Math.pow(output[i] - predicted[i], 2);
    }
    return loss;
  }
  serialize() {
    return JSON.stringify({
      inputNodes: this.inputNodes,
      hiddenNodes: this.hiddenNodes,
      outputNodes: this.outputNodes,
      weightsIH: this.weightsIH,
      weightsHO: this.weightsHO,
      biasH: this.biasesH,
      biasO: this.biasesO,
      learningRate: this.learningRate,
    });
  }
  static deserialize(data) {
    console.log("data: ", data);
    const nn = new NeuralNetwork(
      data.inputNodes,
      data.hiddenNodes,
      data.outputNodes,
    );
    nn.learningRate = data.learningRate;
    nn.weightsIH = Matrix.fromObject(data.weightsIH);
    nn.weightsHO = Matrix.fromObject(data.weightsHO);
    nn.biasesH = Matrix.fromObject(data.biasH);
    nn.biasesO = Matrix.fromObject(data.biasO);
    return nn;
  }
}
