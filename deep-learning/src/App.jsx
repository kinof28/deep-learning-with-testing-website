import { useEffect, useRef, useState } from "react";
import { NeuralNetwork } from "./lib/NeuralNetwork/NeuralNetwork.js";
import model from "./lib/NeuralNetwork/model.json";

function App() {
  const canvas = useRef(null);
  const context = useRef(null);
  let isDrawing = false;
  const secondCanvas = useRef(null);
  const secondContext = useRef(null);
  const [output, setOutput] = useState(null);

  useEffect(() => {
    const rect = canvas.current.getBoundingClientRect();
    canvas.current.width = rect.width;
    canvas.current.height = rect.height;
    const dpRatio = window.devicePixelRatio;
    canvas.current.width = rect.width * dpRatio;
    canvas.current.height = rect.height * dpRatio;
    context.current = canvas.current.getContext("2d");
    context.current.scale(dpRatio, dpRatio);
    context.current.lineWidth = 52;
    context.current.lineJoin = "round";
    context.current.lineCap = "round";
    context.current.willReadFrequently = true;

    secondContext.current = secondCanvas.current.getContext("2d");
  }, []);

  const handleMouseDown = (event) => {
    if (event.button === 0) {
      isDrawing = true;
      context.current.beginPath();
      let elementRect = event.target.getBoundingClientRect();
      context.current.moveTo(
        event.clientX - elementRect.left,
        event.clientY - elementRect.top,
      );
    }
  };

  const handleMouseUp = (event) => {
    if (event.button === 0) {
      isDrawing = false;
    }
  };

  const handleMouseMove = (event) => {
    if (isDrawing) {
      let elementRect = event.target.getBoundingClientRect();
      context.current.lineTo(
        event.clientX - elementRect.left,
        event.clientY - elementRect.top,
      );
      context.current.stroke();
      updateSmallImage();
    }
  };

  const clear = () => {
    context.current.clearRect(
      0,
      0,
      canvas.current.width,
      canvas.current.height,
    );
    secondContext.current.clearRect(
      0,
      0,
      secondCanvas.current.width,
      secondCanvas.current.height,
    );
  };

  const updateSmallImage = () => {
    secondContext.current.drawImage(
      canvas.current,
      0,
      0,
      canvas.current.width,
      canvas.current.height,
      0,
      0,
      28,
      28,
    );
  };
  const getImage = () => {
    const image = secondContext.current.getImageData(
      0,
      0,
      secondCanvas.current.width,
      secondCanvas.current.height,
    );
    const input = new Array(28).fill().map(() => new Array(28).fill(0));
    let red = 0,
      green = 0,
      blue = 0,
      alpha = 0;

    let j = 0,
      k = 0;
    for (let i = 0; i < image.data.length; i += 4) {
      alpha = image.data[i + 3] / 255;
      red = (1 - alpha) * 255 + image.data[i] * alpha;
      green = (1 - alpha) * 255 + image.data[i + 1] * alpha;
      blue = (1 - alpha) * 255 + image.data[i + 2] * alpha;
      input[j][k] = Math.floor((red + green + blue) / 3) / 255;
      k++;
      if (k === 28) {
        k = 0;
        j++;
      }
    }
    return input;
  };

  const predict = () => {
    const image = getImage();
    const nn = NeuralNetwork.deserialize(model);
    const prediction = nn.predict(image.flat());
    let max = -Infinity;
    let output;
    for (let i = 0; i < prediction.length; i++) {
      if (prediction[i] > max) {
        max = prediction[i];
        output = i;
      }
    }
    setOutput(output);
  };

  return (
    <div className="p-4 w-full flex-col bg-gray-600 h-screen ">
      <div className="w-full flex justify-center">
        <div className="flex flex-col mx-6 gap-4">
          <button
            onClick={clear}
            className="p-6 uppercase text-4xl h-fit cursor-pointer font-bold text-white bg-gray-800 rounded"
          >
            clear
          </button>
          <button
            onClick={predict}
            className="p-6 uppercase text-4xl h-fit cursor-pointer font-bold text-white bg-blue-900 rounded"
          >
            Guess
          </button>
        </div>
        <canvas
          height={28 * 10}
          width={28 * 10}
          ref={canvas}
          className="border-2 w-96 h-96 bg-white"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        ></canvas>
        <canvas
          height={28}
          width={28}
          ref={secondCanvas}
          className="border-2 bg-white ml-6 h-28 w-28 hidden"
        ></canvas>
      </div>
      {output !== null && (
        <div className="text-4xl text-white">
          Prediction:
          <span className="text-green-600 font-bold px-2">{output}</span>
        </div>
      )}
    </div>
  );
}

export default App;
