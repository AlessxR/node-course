const { parentPort, workerData } = require("worker_threads");
const factorial = require("./factorial");

if (!parentPort) {
    throw new Error("worker.js must be run as a Worker");
}

if (!Array.isArray(workerData?.array)) {
    throw new TypeError("workerData.array must be an array");
}

parentPort.postMessage(workerData.array.map((value) => factorial(value)));
