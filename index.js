import { NeuralNetwork } from "./NeuralNetwork.js";
import { printImage, readImages, readLabels } from "./dataset/index.js";
import * as fs from "node:fs/promises";
console.log("testing neural network from scratch...");
const nn = new NeuralNetwork(28 * 28, 512, 10);
let data, labels;
const loadData = async (isTraining = true) => {
  try {
    console.log("loading images...");
    data = await readImages(isTraining);
    console.log("loading labels...");
    labels = await readLabels(isTraining);
  } catch (error) {
    console.error("error in loadData function: ", error);
  }
};
const trainModel = () => {
  if (!data) {
    throw new Error("load data before training model");
  }
  console.log("training the model...");
  for (let i = 0; i < data.length; i++) {
    nn.train(data[i].flat(), labels[i]);

    if (i % 50 === 0) {
      console.log(((i * 100) / data.length).toFixed(4));
    }
  }
};
const testModel = () => {
  let totalLoss = 0;
  if (!data) {
    throw new Error("load data before testing model");
  }
  console.log("testing the model");
  for (let i = 0; i < data.length; i++) {
    totalLoss += nn.calculateLoss(data[i].flat(), labels[i]);
  }
  console.log("totalLoss: ", totalLoss);
};
await loadData(false);
testModel();
await loadData();
trainModel();
await loadData(false);
testModel();
fs.writeFile("./model2.json", nn.serialize());
