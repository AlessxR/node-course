const { Worker } = require("worker_threads");
const path = require("path");
const { performance } = require("perf_hooks");

const compute = (array) => {
    return new Promise((resolve, reject) => {
        const worker = new Worker(path.join(__dirname, "worker.js"), {
            workerData: { array },
        });

        worker.once("message", resolve);
        worker.once("error", reject);
        worker.once("exit", (code) => {
            if (code !== 0) {
                reject(new Error(`Worker stopped with exit code ${code}`));
            }
        });
    });
};

const main = async () => {
    performance.mark("start");
    const jobs = [
        [25, 20, 19, 48, 30, 50],
        [25, 20, 19, 48, 30, 50],
        [25, 20, 19, 48, 30, 50],
        [25, 20, 19, 48, 30, 50],
    ];

    const result = await Promise.all(jobs.map(compute));
    console.log(result);

    performance.mark("end");
    performance.measure("main", "start", "end");
    console.log(performance.getEntriesByName("main").pop());
};

module.exports = { compute, main };

if (require.main === module) {
    main().catch((error) => {
        console.error(error);
        process.exitCode = 1;
    });
}
