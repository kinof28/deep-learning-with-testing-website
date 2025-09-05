import * as fs from "node:fs/promises";

const printImage = (image) => {
  let output = "";
  for (let i = 0; i < image.length; i++) {
    for (let j = 0; j < image[i].length; j++) {
      output += image[i][j] > 0.25 ? "@" : " ";
    }
    output += "\n";
  }
  console.log(output);
};
const readImages = async (isTraining = true) => {
  let dataSet;
  const result = [];
  const path = isTraining
    ? "/train-images.idx3-ubyte"
    : "/t10k-images.idx3-ubyte";
  try {
    dataSet = await fs.open(import.meta.dirname + path);
    const data = await dataSet.readFile();
    for (let start = 4 + 3 * 4; start < data.length; start += 28 * 28) {
      const image = new Array(28).fill().map(() => new Array(28).fill(0));
      for (let i = 0; i < 28 * 28; i++) {
        image[Math.floor(i / 28)][i % 28] = data.at(start + i) / 255.0;
      }
      result.push(image);
    }
  } catch (error) {
    console.error("error from read images function: ", error);
  } finally {
    dataSet?.close();
    return result;
  }
};
const readLabels = async (isTraining) => {
  let dataSet;
  const result = [];
  const path = isTraining
    ? "/train-labels.idx1-ubyte"
    : "/t10k-labels.idx1-ubyte";
  try {
    dataSet = await fs.open(import.meta.dirname + path);
    const data = await dataSet.readFile();
    let start = 4 + 1 * 4;
    for (let i = start; i < data.length; i++) {
      const label = new Array(10).fill(0);
      label[data[i]] = 1;
      result.push(label);
    }
  } catch (error) {
    console.error("error from read labels function: ", error);
  } finally {
    dataSet?.close();
    return result;
  }
};

export { readImages, readLabels, printImage };
